import { getYears,getCellules,getEcoles,getEnseignants,getAbsences } from "@/lib/queries";
import { requireUser,supervisorCelluleId } from "@/lib/permissions";
import { MONTHS } from "@/lib/absences";
import { PageHeader } from "@/components/ui";
import ReportFilters from "./ReportFilters";
import ExportButtons from "./ExportButtons";
export default async function RapportsPage({searchParams}:{searchParams:{annee?:string;cellule?:string;ecole?:string;enseignant?:string;mois?:string}}){
 const user=await requireUser();const celluleId=supervisorCelluleId(user);
 const [annees,cellules,ecoles,enseignants,absences]=await Promise.all([getYears(),getCellules(celluleId),getEcoles(celluleId),getEnseignants(celluleId),getAbsences({anneeId:searchParams.annee,celluleId:celluleId??searchParams.cellule,ecoleId:searchParams.ecole,enseignantId:searchParams.enseignant,mois:searchParams.mois})]);
 return(<div><PageHeader title="Rapports et exports" description="Rapports par enseignant, école, cellule et IEF."/>
 <ReportFilters annees={annees} cellules={cellules} ecoles={ecoles} enseignants={enseignants} celluleId={celluleId}/>
 <ExportButtons query={searchParams}/>
 <div className="table-container" style={{marginTop:16}}><table className="table"><thead><tr><th className="sticky-first-col">Enseignant</th><th>École</th><th>Cellule</th><th>Date</th><th>Mois</th><th>Motif</th></tr></thead><tbody>{absences.map(a=>(<tr key={a.id}><td className="sticky-first-col">{a.prenom} {a.nom}</td><td>{a.ecole_nom}</td><td>{a.cellule_nom}</td><td>{new Date(a.date_absence).toLocaleDateString("fr-FR")}</td><td>{new Date(a.date_absence).toLocaleDateString("fr-FR",{month:"long",year:"numeric"})}</td><td>{a.motif??"—"}</td></tr>))}</tbody></table></div></div>)}