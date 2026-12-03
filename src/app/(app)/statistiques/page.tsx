import { getYears,getMonthlyStats,getStatsByDimension } from "@/lib/queries";
import { requireUser,supervisorCelluleId } from "@/lib/permissions";
import { MONTHS } from "@/lib/absences";
import { PageHeader } from "@/components/ui";
export default async function StatistiquesPage({searchParams}:{searchParams:{annee?:string}}){
 const user=await requireUser();const celluleId=supervisorCelluleId(user);
 const annees=await getYears();const active=annees.find(a=>a.id===searchParams.annee)??annees.find(a=>a.active)??annees[0];
 const [monthly,byCellule,byEcole]=await Promise.all([getMonthlyStats(active?.id??"",celluleId),getStatsByDimension(active?.id??"","cellule",celluleId),getStatsByDimension(active?.id??"","ecole",celluleId)]);
 const counts=MONTHS.map(m=>({label:m.label,count:monthly.filter(x=>x.mois===m.value).reduce((s,x)=>s+x.total,0)}));
 const max=Math.max(1,...counts.map(c=>c.count));
 return(<div><PageHeader title="Statistiques et cumuls" description={`Année scolaire : ${active?.libelle??"—"}`}/>
 <form className="filters-bar" action="/statistiques"><select name="annee" className="form-select">{annees.map(a=><option key={a.id} value={a.id}>{a.libelle}</option>)}</select><button className="btn btn-secondary">Appliquer</button></form>
 <div className="card-grid" style={{marginTop:24}}>
 <div className="chart-card"><h3 className="chart-title">Cumul mensuel</h3><div className="progress-list">{counts.map(c=>(<div className="progress-row" key={c.label}><span className="progress-label">{c.label}</span><div className="progress-track"><div className="progress-fill" style={{width:`${(c.count/max)*100}%`}}/></div><span className="progress-value">{c.count}</span></div>))}</div></div>
 <div className="chart-card"><h3 className="chart-title">Par cellule</h3><div className="progress-list">{byCellule.map(c=>(<div className="progress-row" key={c.label}><span className="progress-label">{c.label}</span><div className="progress-track"><div className="progress-fill" style={{width:`${(c.total/Math.max(1,...byCellule.map(x=>x.total)))*100}%`}}/></div><span className="progress-value">{c.total}</span></div>))}</div></div>
 <div className="chart-card"><h3 className="chart-title">Par école</h3><div className="progress-list">{byEcole.map(e=>(<div className="progress-row" key={e.label}><span className="progress-label">{e.label}</span><div className="progress-track"><div className="progress-fill is-accent" style={{width:`${(e.total/Math.max(1,...byEcole.map(x=>x.total)))*100}%`}}/></div><span className="progress-value">{e.total}</span></div>))}</div></div>
 </div></div>)}