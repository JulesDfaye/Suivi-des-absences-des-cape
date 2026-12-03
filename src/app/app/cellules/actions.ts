"use server";
import { queryOne,execute } from "@/lib/db";
import { requireAdmin } from "@/lib/permissions";
import { celluleSchema } from "@/lib/validators";
import { recordAudit } from "@/lib/audit";
import { revalidatePath } from "next/cache";
export async function createCellule(fd:FormData){const user=await requireAdmin();const p=celluleSchema.safeParse(Object.fromEntries(fd));if(!p.success)return{message:p.error.issues[0].message};
 const exists=await queryOne(`SELECT id FROM cellules WHERE nom=$1`,[p.data.nom]);if(exists)return{message:"Cette cellule existe déjà."};
 const c=await queryOne(`INSERT INTO cellules (nom,responsable,zone) VALUES ($1,$2,$3) RETURNING *`,[p.data.nom,p.data.responsable||null,p.data.zone||null]);
 await recordAudit({userId:user.id,action:"CREATE",entity:"Cellule",entityId:c.id,after:c});revalidatePath("/cellules");return{message:"Cellule enregistrée."}}
export async function deleteCellule(id:string){const user=await requireAdmin();const before=await queryOne(`SELECT * FROM cellules WHERE id=$1`,[id]);if(!before)return{message:"Introuvable."};await execute(`DELETE FROM cellules WHERE id=$1`,[id]);await recordAudit({userId:user.id,action:"DELETE",entity:"Cellule",entityId:id,before:before});revalidatePath("/cellules");return{message:"Cellule supprimée."}}