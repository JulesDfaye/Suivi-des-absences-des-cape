"use server";
import { queryOne,execute } from "@/lib/db";
import { requireUser,supervisorCelluleId } from "@/lib/permissions";
import { enseignantSchema } from "@/lib/validators";
import { recordAudit } from "@/lib/audit";
import { revalidatePath } from "next/cache";
export async function createEnseignant(fd:FormData){const user=await requireUser();const p=enseignantSchema.safeParse(Object.fromEntries(fd));if(!p.success)return{message:p.error.issues[0].message};
 const allowed=supervisorCelluleId(user);if(allowed&&p.data.celluleId!==allowed)return{message:"Accès refusé."};
 const ecole=await queryOne(`SELECT * FROM ecoles WHERE id=$1`,[p.data.ecoleId]);if(!ecole||(allowed&&ecole.cellule_id!==allowed))return{message:"École invalide."};
 const exists=await queryOne(`SELECT id FROM enseignants WHERE prenom=$1 AND nom=$2 AND ecole_id=$3`,[p.data.prenom,p.data.nom,p.data.ecoleId]);if(exists)return{message:"Cet enseignant existe déjà dans cette école."};
 const e=await queryOne(`INSERT INTO enseignants (matricule,prenom,nom,ecole_id,cellule_id) VALUES ($1,$2,$3,$4,$5) RETURNING *`,[p.data.matricule||null,p.data.prenom,p.data.nom,p.data.ecoleId,p.data.celluleId]);
 await recordAudit({userId:user.id,action:"CREATE",entity:"Enseignant",entityId:e.id,after:e});revalidatePath("/enseignants");return{message:"Enseignant enregistré."}}
export async function deleteEnseignant(id:string){const user=await requireUser();const e=await queryOne(`SELECT * FROM enseignants WHERE id=$1`,[id]);if(!e)return{message:"Introuvable."};
 const allowed=supervisorCelluleId(user);if(allowed&&e.cellule_id!==allowed)return{message:"Accès refusé."};
 await execute(`DELETE FROM enseignants WHERE id=$1`,[id]);await recordAudit({userId:user.id,action:"DELETE",entity:"Enseignant",entityId:id,before:e});revalidatePath("/enseignants");return{message:"Enseignant supprimé."}}