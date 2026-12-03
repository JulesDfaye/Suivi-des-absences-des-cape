import { getYears,getCellules,getEcoles,getEnseignants,getAbsences } from "@/lib/queries";
import { requireUser,supervisorCelluleId } from "@/lib/permissions";
import { MONTHS } from "@/lib/absences";
import { PageHeader } from "@/components/ui";
import AbsenceForm from "./AbsenceForm";
import DeleteAbsence from "./DeleteAbsence";
export default async function AbsencesPage({searchParams}:{searchParams:{annee?:string;ecole?:string;enseignant?:string;mois?:string}}){
 const user=await requireUser();const celluleId=supervisorCelluleId(user);
 const [annees,cellules,ecoles,enseignants,absences]=await Promise.all([getYears(),getCellules(celluleId),getEcoles(celluleId),getEnseignants(celluleId),getAbsences({anneeId:searchParams.annee,celluleId,ecoleId:searchParams.ecole,enseignantId:searchParams.enseignant,mois:searchParams.mois})]);
 return(<div><PageHeader title="Registre des absences" description="Une absence correspond à un mois. Les doublons mensuels sont bloqués."/><AbsenceForm enseignants={enseignants} annees={annees} celluleId={celluleId}/>
 <form className="filters-bar" style={{marginTop:24}} action="/absences">
  <select name="annee" className="form-select"><option value="">Toutes les années</option>{annees.map(a=><option key={a.id} value={a.id}>{a.libelle}</option>)}</select>
  <select name="ecole" className="form-select"><option value="">Toutes les écoles</option>{ecoles.map(e=><option key={e.id} value={e.id}>{e.nom}</option>)}</select>
  <select name="enseignant" className="form-select"><option value="">Tous les enseignants</option>{enseignants.map(e=><option key={e.id} value={e.id}>{e.prenom} {e.nom}</option>)}</select>
  <select name="mois" className="form-select"><option value="">Tous les mois</option>{MONTHS.map(m=><option key={m.value} value={m.value}>{m.label}</option>)}</select>
  <button className="btn btn-secondary">Filtrer</button></form>
 <div className="table-container" style={{marginTop:16}}><table className="table"><thead><tr><th className="sticky-first-col">Enseignant</th><th>École</th><th>Cellule</th><th>Date</th><th>Mois</th><th>Motif</th><th>Saisi par</th><th>Actions</th></tr></thead><tbody>{absences.map(a=>(<tr key={a.id}><td className="sticky-first-col">{a.prenom} {a.nom}</td><td>{a.ecole_nom}</td><td>{a.cellule_nom}</td><td>{new Date(a.date_absence).toLocaleDateString("fr-FR")}</td><td>{new Date(a.date_absence).toLocaleDateString("fr-FR",{month:"long",year:"numeric"})}</td><td>{a.motif??"—"}</td><td>{a.saisi_par}</td><td><DeleteAbsence id={a.id}/></td></tr>))}</tbody></table></div></div>)}