import { query, queryOne } from "@/lib/db";
export const getActiveYear=()=>queryOne(`SELECT * FROM annees_scolaires WHERE active=true ORDER BY annee_debut DESC LIMIT 1`);
export const getYears=()=>query(`SELECT * FROM annees_scolaires ORDER BY annee_debut DESC`);
export const getCellules=(id?:string|null)=>query(`SELECT * FROM cellules ${id?"WHERE id=$1":""} ORDER BY nom`,id?[id]:[]);
export const getEcoles=(id?:string|null)=>query(`SELECT e.*,c.nom AS cellule_nom FROM ecoles e JOIN cellules c ON c.id=e.cellule_id ${id?"WHERE e.cellule_id=$1":""} ORDER BY e.nom`,id?[id]:[]);
export const getEnseignants=(celluleId?:string|null,q?:string)=>{
  const p:any[]=[];let where="";
  if(celluleId){p.push(celluleId);where=` WHERE e.cellule_id=$1`}
  if(q){p.push(`%${q}%`);where+=p.length===1?" WHERE":" AND";where+=` (e.prenom ILIKE $${p.length} OR e.nom ILIKE $${p.length} OR e.matricule ILIKE $${p.length})`}
  return query(`SELECT e.*,ec.nom AS ecole_nom,c.nom AS cellule_nom,(SELECT COUNT(*) FROM absences a WHERE a.enseignant_id=e.id)::int AS absences_count FROM enseignants e JOIN ecoles ec ON ec.id=e.ecole_id JOIN cellules c ON c.id=e.cellule_id ${where} ORDER BY e.nom,e.prenom`,p);
};
export const getAbsences=(f:{anneeId?:string;celluleId?:string|null;ecoleId?:string;enseignantId?:string;mois?:string})=>{
  const p:any[]=[];const c:string[]=[];
  if(f.celluleId){p.push(f.celluleId);c.push(`a.cellule_id=$${p.length}`)}
  if(f.anneeId){p.push(f.anneeId);c.push(`a.annee_scolaire_id=$${p.length}`)}
  if(f.ecoleId){p.push(f.ecoleId);c.push(`a.ecole_id=$${p.length}`)}
  if(f.enseignantId){p.push(f.enseignantId);c.push(`a.enseignant_id=$${p.length}`)}
  if(f.mois){p.push(Number(f.mois));c.push(`a.mois=$${p.length}`)}
  const where=c.length?`WHERE ${c.join(" AND ")}`:"";
  return query(`SELECT a.*,e.prenom,e.nom,ec.nom AS ecole_nom,c.nom AS cellule_nom,an.libelle AS annee_libelle,u.name AS saisi_par FROM absences a JOIN enseignants e ON e.id=a.enseignant_id JOIN ecoles ec ON ec.id=a.ecole_id JOIN cellules c ON c.id=a.cellule_id JOIN annees_scolaires an ON an.id=a.annee_scolaire_id JOIN users u ON u.id=a.saisi_par_id ${where} ORDER BY a.date_absence DESC`,p);
};
export const getMonthlyStats=(anneeId:string,celluleId?:string|null)=>{
  const p:any[]=[anneeId];let where="WHERE a.annee_scolaire_id=$1";
  if(celluleId){p.push(celluleId);where+=" AND a.cellule_id=$2"}
  return query(`SELECT mois,annee,COUNT(*)::int AS total FROM absences a ${where} GROUP BY mois,annee ORDER BY annee,mois`,p);
};
export const getStatsByDimension=(anneeId:string,dim:"cellule"|"ecole",celluleId?:string|null)=>{
  const p:any[]=[anneeId];let where="WHERE a.annee_scolaire_id=$1";
  if(celluleId){p.push(celluleId);where+=" AND a.cellule_id=$2"}
  const join=dim==="cellule"?"JOIN cellules c ON c.id=a.cellule_id":"JOIN ecoles ec ON ec.id=a.ecole_id";
  const label=dim==="cellule"?"c.nom":"ec.nom";
  return query(`SELECT ${label} AS label,COUNT(*)::int AS total FROM absences a ${join} ${where} GROUP BY ${label} ORDER BY total DESC`,p);
};