import { getYears } from "@/lib/queries";
import { requireAdmin } from "@/lib/permissions";
import { PageHeader } from "@/components/ui";
import AnneeForm from "./AnneeForm";
import ActivateAnnee from "./ActivateAnnee";
export default async function ParametresPage(){await requireAdmin();const annees=await getYears();
 return(<div><PageHeader title="Paramètres" description="Gestion pluriannuelle des années scolaires."/><AnneeForm/>
 <div className="table-container" style={{marginTop:24}}><table className="table"><thead><tr><th className="sticky-first-col">Année scolaire</th><th>Début</th><th>Fin</th><th>Statut</th><th>Action</th></tr></thead><tbody>{annees.map(a=>(<tr key={a.id}><td className="sticky-first-col">{a.libelle}</td><td>{a.annee_debut}</td><td>{a.annee_fin}</td><td>{a.active?"Active":"Inactive"}</td><td><ActivateAnnee id={a.id} active={a.active}/></td></tr>))}</tbody></table></div></div>)}