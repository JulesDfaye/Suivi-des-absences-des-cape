"use client";
import { createUser } from "./actions";
export default function UserForm({cellules,currentUserId}:{cellules:any[];currentUserId:string}){return(<form action={createUser} className="card form-card" style={{marginBottom:24}}><div className="form-grid">
 <div className="form-field"><label className="form-label">E-mail</label><input name="email" type="email" required className="form-input"/></div>
 <div className="form-field"><label className="form-label">Nom complet</label><input name="name" required className="form-input"/></div>
 <div className="form-field"><label className="form-label">Profil</label><select name="role" required className="form-select"><option value="SUPERVISOR">Superviseur de cellule</option><option value="ADMIN_IEF">Administrateur IEF</option></select></div>
 <div className="form-field"><label className="form-label">Cellule</label><select name="celluleId" className="form-select"><option value="">— Aucune —</option>{cellules.map(c=><option key={c.id} value={c.id}>{c.nom}</option>)}</select></div>
 <div className="form-field"><label className="form-label">Mot de passe</label><input name="password" type="password" required minLength={8} className="form-input"/></div>
 <div className="form-actions"><button className="btn btn-primary">Créer l’utilisateur</button></div></div></form>)}