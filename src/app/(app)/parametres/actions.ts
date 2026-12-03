"use server";
import { queryOne,execute } from "@/lib/db";
import { requireAdmin } from "@/lib/permissions";
import { anneeSchema } from "@/lib/validators";
import { recordAudit } from "@/lib/audit";
import { revalidatePath } from "next/cache";
export async function createAnnee(fd:FormData){const admin=await requireAdmin();const p=anneeSchema.safeParse(Object.fromEntries(fd));if(!p.success)return{message:p.error.issues[0].message};
 const active=p.data.active??false;if(active)await execute(`UPDATE annees_scolaires SET active=false`);
 const a=await queryOne(`INSERT INTO annees_scolaires (libelle,annee_debut,annee_fin,active) VALUES ($1,$2,$3,$4) ON CONFLICT (libelle) DO UPDATE SET active=EXCLUDED.active RETURNING *`,[p.data.libelle,p.data.anneeDebut,p.data.anneeDebut+1,active]);
 await recordAudit({userId:admin.id,action:"CREATE",entity:"AnneeScolaire",entityId:a.id,after:a});revalidatePath("/parametres");return{message:"Année enregistrée."}}
export async function activateAnnee(id:string,active:boolean){const admin=await requireAdmin();if(active)await execute(`UPDATE annees_scolaires SET active=false`);
 const a=await queryOne(`UPDATE annees_scolaires SET active=$1 WHERE id=$2 RETURNING *`,[active,id]);
 await recordAudit({userId:admin.id,action:"UPDATE",entity:"AnneeScolaire",entityId:id,after:a});revalidatePath("/parametres");return{message:active?"Année activée.":"Année désactivée."}}