import { getCellules } from "@/lib/queries";
import { requireAdmin } from "@/lib/permissions";
import { PageHeader } from "@/components/ui";
import CelluleForm from "./CelluleForm";
import DeleteCellule from "./DeleteCellule";
export default async function CellulesPage(){await requireAdmin();const cellules=await getCellules();
 return(<div><PageHeader title="Cellules pédagogiques" description="Création et suivi des cellules de l’IEF."/><CelluleForm/>
 <div className="table-container" style={{marginTop:24}}><table className="table"><thead><tr><th className="sticky-first-col">Cellule</th><th>Responsable</th><th>Zone</th><th className="total-cell">Absences</th><th>Actions</th></tr></thead><tbody>{cellules.map(c=>(<tr key={c.id}><td className="sticky-first-col">{c.nom}</td><td>{c.responsable??"—"}</td><td>{c.zone??"—"}</td><td className="total-cell">0</td><td><DeleteCellule id={c.id}/></td></tr>))}</tbody></table></div></div>)}