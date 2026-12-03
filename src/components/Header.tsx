"use client";
import { signOut } from "next-auth/react";
export default function Header({user}:{user:any}){
 const isAdmin=user.role==="ADMIN_IEF";
 return(<header className="topbar"><div><p className="topbar-title">CAP Gossas Centre</p><p className="topbar-subtitle">{isAdmin?"Périmètre : toutes les cellules de l’IEF":"Périmètre : votre cellule pédagogique"}</p></div>
 <div className="topbar-actions"><select className="form-select" defaultValue="2026-2027"><option>2026-2027</option><option>2025-2026</option></select>
 <span className="user-chip">{user.name} <span className="user-role">{isAdmin?"Administrateur IEF":"Superviseur"}</span></span>
 <button className="btn btn-primary" onClick={()=>signOut({callbackUrl:"/connexion"})}>Déconnexion</button></div></header>)}