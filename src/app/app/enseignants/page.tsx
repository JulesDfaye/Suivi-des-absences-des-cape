import { getCellules,getEcoles,getEnseignants } from "@/lib/queries";
import { requireUser,supervisorCelluleId } from "@/lib/permissions";
import { PageHeader } from "@/components/ui";
import EnseignantForm from "./EnseignantForm";
import DeleteEnseignant from "./DeleteEnseignant";
export default async function EnseignantsPage({searchParams}:{searchParams:{q?:string}}){
 const user=await requireUser();const celluleId=supervisorCelluleId(user);
 const [cellules,ecoles,enseignants]=await Promise.all([getCellules(celluleId),getEcoles(celluleId),getEnseignants(celluleId,searchParams.q)]);
 return(<div><PageHeader title="Gestion des enseignants" description="Inscription, recherche et affectation."/><EnseignantForm cellules={cellules} ecoles={ecoles} celluleId={celluleId}/>
 <form className="filters-bar" style={{marginTop:24}} action="/enseignants"><input name="q" defaultValue={searchParams.q} placeholder="Rechercher…" className="form-input"/><button className="btn btn-secondary">Rechercher</button></form>
 <div className="table-container" style={{marginTop:16}}><table className="table"><thead><tr><th className="sticky-first-col">Enseignant</th><th>Matricule</th><th>École</th><th>Cellule</th><th className="total-cell">Absences</th><th>Actions</th></tr></thead><tbody>{enseignants.map(e=>(<tr key={e.id}><td className="sticky-first-col">{e.prenom} {e.nom}</td><td>{e.matricule??"—"}</td><td>{e.ecole_nom}</td><td>{e.cellule_nom}</td><td className="total-cell">{e.absences_count}</td><td><DeleteEnseignant id={e.id}/></td></tr>))}</tbody></table></div></div>)}