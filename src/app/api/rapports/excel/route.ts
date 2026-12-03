import { NextRequest } from "next/server";
import ExcelJS from "exceljs";
import { query } from "@/lib/db";
import { auth } from "@/lib/auth";
import { MONTHS } from "@/lib/absences";
import { recordAudit } from "@/lib/audit";
export async function GET(req:NextRequest){
 const session=await auth();const user=session?.user as any;
 if(!user?.id)return new Response("Non autorisé",{status:401});
 const celluleId=user.role==="SUPERVISOR"?user.celluleId:req.nextUrl.searchParams.get("cellule")||undefined;
 const absences=await query(`SELECT a.*,e.prenom,e.nom,ec.nom AS ecole_nom,c.nom AS cellule_nom FROM absences a JOIN enseignants e ON e.id=a.enseignant_id JOIN ecoles ec ON ec.id=a.ecole_id JOIN cellules c ON c.id=a.cellule_id WHERE ($1::uuid IS NULL OR a.annee_scolaire_id=$1) AND ($2::uuid IS NULL OR a.cellule_id=$2) AND ($3::uuid IS NULL OR a.ecole_id=$3) AND ($4::uuid IS NULL OR a.enseignant_id=$4) AND ($5::int IS NULL OR a.mois=$5) ORDER BY a.date_absence`,[req.nextUrl.searchParams.get("annee"),celluleId,req.nextUrl.searchParams.get("ecole"),req.nextUrl.searchParams.get("enseignant"),req.nextUrl.searchParams.get("mois")]);
 const wb=new ExcelJS.Workbook();const ws=wb.addWorksheet("Absences");
 ws.columns=[{header:"Prénom",key:"prenom",width:20},{header:"Nom",key:"nom",width:20},{header:"École",key:"ecole",width:30},{header:"Cellule",key:"cellule",width:25},{header:"Date",key:"date",width:15},{header:"Mois",key:"mois",width:18},{header:"Motif",key:"motif",width:30}];
 absences.forEach(a=>ws.addRow({prenom:a.prenom,nom:a.nom,ecole:a.ecole_nom,cellule:a.cellule_nom,date:new Date(a.date_absence).toLocaleDateString("fr-FR"),mois:new Date(a.date_absence).toLocaleDateString("fr-FR",{month:"long",year:"numeric"}),motif:a.motif||""}));
 const monthly=wb.addWorksheet("Cumul mensuel");monthly.columns=[{header:"Mois",key:"mois",width:20},{header:"Total",key:"total",width:15}];
 MONTHS.forEach(m=>monthly.addRow({mois:m.label,total:absences.filter(a=>a.mois===m.value).length}));
 const buffer=await wb.xlsx.writeBuffer();
 await recordAudit({userId:user.id,action:"EXPORT",entity:"Rapport",after:{format:"xlsx",nombre:absences.length}});
 return new Response(buffer as ArrayBuffer,{headers:{"Content-Type":"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet","Content-Disposition":`attachment; filename="rapport_absences_${new Date().toISOString().slice(0,10)}.xlsx"`}})}