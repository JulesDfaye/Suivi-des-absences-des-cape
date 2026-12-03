"use server";
import { queryOne,execute } from "@/lib/db";
import { requireUser,supervisorCelluleId } from "@/lib/permissions";
import { absenceSchema } from "@/lib/validators";
import { absencePeriod } from "@/lib/absences";
import { recordAudit } from "@/lib/audit";
import { revalidatePath } from "next/cache";
export async function createAbsence(fd:FormData){const user=await requireUser();const p=absenceSchema.safeParse(Object.fromEntries(fd));if(!p.success)return{message:p.error.issues[0].message};
 const e=await queryOne(`SELECT * FROM enseignants WHERE id=$1`,[p.data.enseignantId]);if(!e)return{message:"Enseignant introuvable."};
 const allowed=supervisorCelluleId(user);if(allowed&&e.cellule_id!==allowed)return{message:"Accès refusé."};
 const annee=await queryOne(`SELECT * FROM annees_scolaires WHERE id=$1`,[p.data.anneeScolaireId]);if(!annee)return{message:"Année invalide."};
 const {month,year}=absencePeriod(p.data.dateAbsence,annee.annee_debut);
 const exists=await queryOne(`SELECT id FROM absences WHERE enseignant_id=$1 AND annee_scolaire_id=$2 AND mois=$3 AND annee=$4`,[e.id,annee.id,month,year]);
 if(exists)return{message:`Une absence est déjà comptabilisée pour ${month}/${year}.`};
 const a=await queryOne(`INSERT INTO absences (enseignant_id,annee_scolaire_id,date_absence,mois,annee,motif,saisi_par_id,cellule_id,ecole_id) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,[e.id,annee.id,p.data.dateAbsence,month,year,p.data.motif||null,user.id,e.cellule_id,e.ecole_id]);
 await recordAudit({userId:user.id,action:"CREATE",entity:"Absence",entityId:a.id,after:a});revalidatePath("/absences");return{message:"Absence enregistrée."}}
export async function deleteAbsence(id:string){const user=await requireUser();const a=await queryOne(`SELECT * FROM absences WHERE id=$1`,[id]);if(!a)return{message:"Introuvable."};
 const allowed=supervisorCelluleId(user);if(allowed&&a.cellule_id!==allowed)return{message:"Accès refusé."};
 await execute(`DELETE FROM absences WHERE id=$1`,[id]);await recordAudit({userId:user.id,action:"DELETE",entity:"Absence",entityId:id,before:a});revalidatePath("/absences");return{message:"Absence supprimée."}}