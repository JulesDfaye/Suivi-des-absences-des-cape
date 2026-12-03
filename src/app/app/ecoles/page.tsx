import { getCellules,getEcoles } from "@/lib/queries";
import { requireAdmin } from "@/lib/permissions";
import { PageHeader } from "@/components/ui";
import EcoleForm from "./EcoleForm";
import DeleteEcole from "./DeleteEcole";
export default async function EcolesPage(){await requireAdmin();const [cellules,ecoles]=await Promise.all([getCellules(),getEcoles()]);
 return(<div><PageHeader title="Gestion des écoles" description="Référencement des écoles et rattachement aux cellules."/><EcoleForm cellules={cellules}/>
 <div className="table-container" style={{marginTop:24}}><table className="table"><thead><tr><th className="sticky-first-col">École</th><th>Cellule</th><th>Localité</th><th>Actions</th></tr></thead><tbody>{ecoles.map(e=>(<tr key={e.id}><td className="sticky-first-col">{e.nom}</td><td>{e.cellule_nom}</td><td>{e.localite??"—"}</td><td><DeleteEcole id={e.id}/></td></tr>))}</tbody></table></div></div>)}