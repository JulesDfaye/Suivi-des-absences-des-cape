import { getActiveYear,getCellules,getEcoles,getEnseignants,getAbsences,getMonthlyStats } from "@/lib/queries";
import { requireUser,supervisorCelluleId } from "@/lib/permissions";
import { MONTHS } from "@/lib/absences";
import { PageHeader,StatCard } from "@/components/ui";
import Link from "next/link";
export default async function DashboardPage(){
 const user=await requireUser();const celluleId=supervisorCelluleId(user);
 const activeYear=await getActiveYear();
 const [teachers,schools,cellules,absences,monthly]=await Promise.all([
  getEnseignants(celluleId),getEcoles(celluleId),getCellules(celluleId),
  getAbsences({anneeId:activeYear?.id,celluleId}),getMonthlyStats(activeYear?.id??"",celluleId)]);
 const withAbs=new Set(absences.map(a=>a.enseignant_id)).size;
 const participation=teachers.length?(((teachers.length-withAbs)/teachers.length)*100).toFixed(1):"—";
 const counts=MONTHS.map(m=>({label:m.label,count:monthly.find(x=>x.mois===m.value)?.total??0}));
 const max=Math.max(1,...counts.map(c=>c.count));
 return(<div><PageHeader title="Tableau de bord" description={celluleId?"Suivi de votre cellule pédagogique.":"Vue globale de l’IEF de Gossas."} actions={<><Link href="/absences" className="btn btn-primary">Nouvelle absence</Link><Link href="/rapports" className="btn btn-secondary">Générer un rapport</Link></>}/>
 <section className="kpi-grid"><StatCard label="Enseignants" value={teachers.length}/><StatCard label="Absences" value={absences.length} variant="accent"/><StatCard label="Écoles" value={schools.length}/><StatCard label="Taux de participation" value={`${participation} %`}/></section>
 <section className="card"><h3 className="card-title">Évolution mensuelle</h3><div className="progress-list">{counts.map(c=>(<div className="progress-row" key={c.label}><span className="progress-label">{c.label}</span><div className="progress-track"><div className="progress-fill" style={{width:`${(c.count/max)*100}%`}}/></div><span className="progress-value">{c.count}</span></div>))}</div></section>
 <section className="card"><h3 className="card-title">Cellules pédagogiques</h3><div className="table-container"><table className="table"><thead><tr><th className="sticky-first-col">Cellule</th><th>Responsable</th><th>Zone</th><th className="total-cell">Absences</th></tr></thead><tbody>{cellules.map(c=>(<tr key={c.id}><td className="sticky-first-col">{c.nom}</td><td>{c.responsable??"—"}</td><td>{c.zone??"—"}</td><td className="total-cell">{absences.filter(a=>a.cellule_id===c.id).length}</td></tr>))}</tbody></table></div></section></div>)}