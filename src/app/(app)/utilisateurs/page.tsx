import { query } from "@/lib/db";
import { getCellules } from "@/lib/queries";
import { requireAdmin } from "@/lib/permissions";
import { PageHeader } from "@/components/ui";
import UserForm from "./UserForm";
import DeleteUser from "./DeleteUser";
export default async function UtilisateursPage(){const admin=await requireAdmin();const [users,cellules]=await Promise.all([query(`SELECT u.*,c.nom AS cellule_nom FROM users u LEFT JOIN cellules c ON c.id=u.cellule_id ORDER BY u.name`),getCellules()]);
 return(<div><PageHeader title="Utilisateurs et sécurité" description="Création des comptes Administrateur IEF et Superviseur de cellule."/><UserForm cellules={cellules} currentUserId={admin.id}/>
 <div className="table-container" style={{marginTop:24}}><table className="table"><thead><tr><th className="sticky-first-col">Utilisateur</th><th>E-mail</th><th>Profil</th><th>Cellule</th><th>Actions</th></tr></thead><tbody>{users.map(u=>(<tr key={u.id}><td className="sticky-first-col">{u.name}</td><td>{u.email}</td><td>{u.role==="ADMIN_IEF"?"Administrateur IEF":"Superviseur de cellule"}</td><td>{u.cellule_nom??"—"}</td><td><DeleteUser id={u.id} currentUserId={admin.id}/></td></tr>))}</tbody></table></div></div>)}