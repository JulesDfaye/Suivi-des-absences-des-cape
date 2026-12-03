"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
const items=[{href:"/tableau-de-bord",label:"Tableau de bord",icon:"📊",admin:false},{href:"/absences",label:"Saisie quotidienne",icon:"📝",admin:false},{href:"/statistiques",label:"Cumuls Oct-Juil",icon:"📅",admin:false},{href:"/cellules",label:"Cellules pédagogiques",icon:"🏫",admin:true},{href:"/ecoles",label:"Écoles",icon:"🏛️",admin:true},{href:"/enseignants",label:"Enseignants",icon:"👥",admin:false},{href:"/rapports",label:"Rapports IEF",icon:"📄",admin:false},{href:"/utilisateurs",label:"Utilisateurs",icon:"🔐",admin:true},{href:"/parametres",label:"Paramètres",icon:"⚙️",admin:true}];
export default function Sidebar({role}:{role:string}){
 const pathname=usePathname();const isAdmin=role==="ADMIN_IEF";
 return(<aside className="sidebar"><div className="sidebar-brand"><div><p className="sidebar-brand-title">Suivi des absences</p><p className="sidebar-brand-subtitle">IEF de Gossas — Élémentaire</p></div></div>
 <nav className="sidebar-nav">{items.filter(i=>!i.admin||isAdmin).map(i=>(<Link key={i.href} href={i.href} className={`sidebar-link ${pathname===i.href?"is-active":""}`}><span>{i.icon}</span>{i.label}</Link>))}</nav>
 <div className="sidebar-footer">Cellule d’Animation Pédagogique</div></aside>)}