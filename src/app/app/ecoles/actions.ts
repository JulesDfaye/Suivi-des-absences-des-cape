"use server";
import { queryOne,execute } from "@/lib/db";
import { requireAdmin } from "@/lib/permissions";
import { ecoleSchema } from "@/lib/validators";
import { recordAudit } from "@/lib/audit";
import { revalidatePath } from "next/cache";
export async function createEcole(fd:FormData){const user=await requireAdmin();const p=ecoleSchema.safeParse(Object.fromEntries(fd));if(!p.success)return{message:p.error.issues[0].message};
 const exists=await queryOne(`SELECT id FROM ecoles WHERE nom=$1 AND cellule_id=$2`,[p.data.nom,p.data.celluleId]);if(exists)return{message:"Cette école existe déjà dans cette cellule."};
 const e=await queryOne(`INSERT INTO ecoles (nom,cellule_id,localite) VALUES ($1,$2,$3) RETURNING *`,[p.data.nom,p.data.celluleId,p.data.localite||null]);
 await recordAudit({userId:user.id,action:"CREATE",entity:"Ecole",entityId:e.id,after:e});revalidatePath("/ecoles");return{message:"École enregistrée."}}
export async function deleteEcole(id:string){const user=await requireAdmin();const before=await queryOne(`SELECT * FROM ecoles WHERE id=$1`,[id]);if(!before)return{message:"Introuvable."};await execute(`DELETE FROM ecoles WHERE id=$1`,[id]);await recordAudit({userId:user.id,action:"DELETE",entity:"Ecole",entityId:id,before:before});revalidatePath("/ecoles");return{message:"École supprimée."}}