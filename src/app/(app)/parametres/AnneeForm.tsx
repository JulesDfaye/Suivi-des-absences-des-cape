"use client";
import { createAnnee } from "./actions";
export default function AnneeForm(){return(<form action={createAnnee} className="card form-card" style={{marginBottom:24}}><div className="form-grid">
 <div className="form-field"><label className="form-label">Libellé</label><input name="libelle" placeholder="2026-2027" required className="form-input"/></div>
 <div className="form-field"><label className="form-label">Année de début</label><input name="anneeDebut" type="number" required className="form-input"/></div>
 <div className="form-field"><label className="form-label">Année active</label><input type="checkbox" name="active"/></div>
 <div className="form-actions"><button className="btn btn-primary">Enregistrer</button></div></div></form>)}