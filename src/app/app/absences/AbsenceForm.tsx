"use client";
import { createAbsence } from "./actions";
export default function AbsenceForm({enseignants,annees,celluleId}:{enseignants:any[];annees:any[];celluleId:string|null}){return(<form action={createAbsence} className="card form-card" style={{marginBottom:24}}><div className="form-grid">
 <div className="form-field"><label className="form-label">Enseignant</label><select name="enseignantId" required className="form-select"><option value="">— Sélectionner —</option>{enseignants.map(e=><option key={e.id} value={e.id}>{e.prenom} {e.nom} — {e.ecole_nom}</option>)}</select></div>
 <div className="form-field"><label className="form-label">Année scolaire</label><select name="anneeScolaireId" required className="form-select"><option value="">— Sélectionner —</option>{annees.map(a=><option key={a.id} value={a.id}>{a.libelle}</option>)}</select></div>
 <div className="form-field"><label className="form-label">Date d’absence</label><input type="date" name="dateAbsence" required className="form-input"/></div>
 <div className="form-field"><label className="form-label">Motif</label><input name="motif" className="form-input"/></div>
 <div className="form-actions"><button className="btn btn-primary">Enregistrer</button></div></div></form>)}