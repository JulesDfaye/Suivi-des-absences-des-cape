"use client";
import { createEnseignant } from "./actions";
export default function EnseignantForm({cellules,ecoles,celluleId}:{cellules:any[];ecoles:any[];celluleId:string|null}){return(<form action={createEnseignant} className="card form-card" style={{marginBottom:24}}><div className="form-grid">
 <div className="form-field"><label className="form-label">Matricule</label><input name="matricule" className="form-input"/></div>
 <div className="form-field"><label className="form-label">Prénom</label><input name="prenom" required className="form-input"/></div>
 <div className="form-field"><label className="form-label">Nom</label><input name="nom" required className="form-input"/></div>
 <div className="form-field"><label className="form-label">École</label><select name="ecoleId" required className="form-select"><option value="">— Sélectionner —</option>{ecoles.map(e=><option key={e.id} value={e.id}>{e.nom}</option>)}</select></div>
 <div className="form-field"><label className="form-label">Cellule</label><select name="celluleId" required defaultValue={celluleId??""} className="form-select"><option value="">— Sélectionner —</option>{cellules.map(c=><option key={c.id} value={c.id}>{c.nom}</option>)}</select></div>
 <div className="form-actions"><button className="btn btn-primary">Enregistrer</button></div></div></form>)}