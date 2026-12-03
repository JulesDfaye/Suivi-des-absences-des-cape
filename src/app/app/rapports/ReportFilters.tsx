"use client";
import { MONTHS } from "@/lib/absences";
export default function ReportFilters({annees,cellules,ecoles,enseignants,celluleId}:any){return(<form className="filters-bar" action="/rapports">
 <select name="annee" className="form-select"><option value="">Toutes les années</option>{annees.map((a:any)=><option key={a.id} value={a.id}>{a.libelle}</option>)}</select>
 <select name="cellule" className="form-select" disabled={!!celluleId}><option value="">Toutes les cellules</option>{cellules.map((c:any)=><option key={c.id} value={c.id}>{c.nom}</option>)}</select>
 <select name="ecole" className="form-select"><option value="">Toutes les écoles</option>{ecoles.map((e:any)=><option key={e.id} value={e.id}>{e.nom}</option>)}</select>
 <select name="enseignant" className="form-select"><option value="">Tous les enseignants</option>{enseignants.map((e:any)=><option key={e.id} value={e.id}>{e.prenom} {e.nom}</option>)}</select>
 <select name="mois" className="form-select"><option value="">Tous les mois</option>{MONTHS.map(m=><option key={m.value} value={m.value}>{m.label}</option>)}</select>
 <button className="btn btn-primary">Générer</button></form>)}