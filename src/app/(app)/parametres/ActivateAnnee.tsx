"use client";
import { activateAnnee } from "./actions";
export default function ActivateAnnee({id,active}:{id:string;active:boolean}){return<form action={async()=>{await activateAnnee(id,!active)}}><button className={active?"btn btn-secondary":"btn btn-primary"}>{active?"Désactiver":"Activer"}</button></form>}