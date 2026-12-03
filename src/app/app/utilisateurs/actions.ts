"use server";
import { queryOne,execute } from "@/lib/db";
import { requireAdmin } from "@/lib/permissions";
import { userSchema } from "@/lib/validators";
import bcrypt from "bcryptjs";
import { recordAudit } from "@/lib/audit";
import { revalidatePath } from "next/cache";
export async function createUser(fd:FormData){const admin=await requireAdmin();const p=userSchema.safeParse(Object.fromEntries(fd));if(!p.success)return{message:p.error.issues[0].message};
 const {email,name,role,celluleId,password}=p.data;if(!password)return{message:"Mot de passe requis."};
 const exists=await queryOne(`SELECT id FROM users WHERE email=$1`,[email.toLowerCase()]);if(exists)return{message:"Cet e-mail est déjà utilisé."};
 const hash=await bcrypt.hash(password,12);
 const u=await queryOne(`INSERT INTO users (email,name,password_hash,role,cellule_id) VALUES ($1,$2,$3,$4,$5) RETURNING id,email,role`,[email.toLowerCase(),name,hash,role,role==="ADMIN_IEF"?null:celluleId||null]);
 await recordAudit({userId:admin.id,action:"CREATE",entity:"User",entityId:u.id,after:{email:u.email,role:u.role}});revalidatePath("/utilisateurs");return{message:"Utilisateur créé."}}
export async function deleteUser(id:string,currentUserId:string){const admin=await requireAdmin();if(id===currentUserId)return{message:"Impossible de supprimer votre compte."};
 const u=await queryOne(`SELECT * FROM users WHERE id=$1`,[id]);if(!u)return{message:"Introuvable."};
 await execute(`DELETE FROM users WHERE id=$1`,[id]);await recordAudit({userId:admin.id,action:"DELETE",entity:"User",entityId:id,before:{email:u.email,role:u.role}});revalidatePath("/utilisateurs");return{message:"Utilisateur supprimé."}}