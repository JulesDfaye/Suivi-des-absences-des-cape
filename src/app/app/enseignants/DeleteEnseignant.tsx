"use client";
import { deleteEnseignant } from "./actions";
export default function DeleteEnseignant({id}:{id:string}){return<form action={async()=>{if(confirm("Supprimer cet enseignant ?"))await deleteEnseignant(id)}}><button className="btn btn-danger">Supprimer</button></form>}