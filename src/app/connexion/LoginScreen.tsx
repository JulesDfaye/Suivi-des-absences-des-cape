"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
type AccountType="ADMIN_IEF"|"SUPERVISOR"|null;
const accounts=[
 {value:"ADMIN_IEF" as const,title:"Administrateur IEF",description:"Accès à toutes les cellules, écoles, enseignants, utilisateurs et statistiques.",icon:"🏛️",features:["Gestion globale de l'IEF","Création des comptes superviseurs","Statistiques et rapports globaux","Paramètres et années scolaires"]},
 {value:"SUPERVISOR" as const,title:"Superviseur de cellule",description:"Accès limité aux enseignants et absences de votre cellule pédagogique.",icon:"👥",features:["Gestion des enseignants de la cellule","Saisie et suivi des absences","Statistiques de la cellule","Rapports de la cellule"]}
];
export default function LoginScreen(){
 const [selected,setSelected]=useState<AccountType>(null);
 const [email,setEmail]=useState("");const [password,setPassword]=useState("");
 const [error,setError]=useState("");const [loading,setLoading]=useState(false);
 const selectedAccount=accounts.find(a=>a.value===selected);
 async function submit(e:React.FormEvent){e.preventDefault();setError("");setLoading(true);
  const r=await signIn("credentials",{email,password,redirect:false});setLoading(false);
  if(r?.error){setError("Identifiant ou mot de passe incorrect.");return}
  window.location.href="/tableau-de-bord";}
 return(
 <main className="login-screen"><div className="login-container">
  <div className="login-brand"><div className="login-brand-icon">🏫</div><div><h1>Suivi des absences des enseignants</h1><p>IEF de Gossas — Élémentaire</p></div></div>
  {!selected?(
  <section className="login-card"><h2 className="login-title">Choisissez votre type de compte</h2><p className="login-subtitle">Sélectionnez le profil correspondant à votre fonction.</p>
   <div className="account-grid">{accounts.map(a=>(<button key={a.value} type="button" className={`account-card ${selected===a.value?"is-selected":""}`} onClick={()=>setSelected(a.value)}><span className="account-icon">{a.icon}</span><span className="account-title">{a.title}</span><span className="account-description">{a.description}</span><span className="account-cta">Continuer →</span></button>))}</div>
   <p className="login-help">En cas de difficulté, contactez l’Administrateur IEF.</p></section>
  ):(
  <section className="login-card">
   <button type="button" className="back-button" onClick={()=>{setSelected(null);setError("")}}>← Changer de type de compte</button>
   <div className="selected-account"><span className="account-icon">{selectedAccount?.icon}</span><div><h2 className="login-title">{selectedAccount?.title}</h2><p className="login-subtitle">{selectedAccount?.description}</p></div></div>
   <ul className="account-features">{selectedAccount?.features.map(f=><li key={f}>{f}</li>)}</ul>
   <form className="login-form" onSubmit={submit}>
    <div className="form-field"><label className="form-label" htmlFor="email">Adresse e-mail</label><input id="email" type="email" className="form-input" value={email} onChange={e=>setEmail(e.target.value)} required/></div>
    <div className="form-field"><label className="form-label" htmlFor="password">Mot de passe</label><input id="password" type="password" className="form-input" value={password} onChange={e=>setPassword(e.target.value)} required/></div>
    {error&&<p className="form-error">{error}</p>}
    <button className="btn btn-primary btn-block" disabled={loading}>{loading?"Connexion…":"Se connecter"}</button>
   </form>
   <p className="login-help">Vos identifiants sont confidentiels. Ne partagez jamais votre mot de passe.</p>
  </section>)}
 </div></main>)}