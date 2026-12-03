"use client";
import { deleteEcole } from "./actions";
export default function DeleteEcole({id}:{id:string}){return<form action={async()=>{if(confirm("Supprimer cette école ?"))await deleteEcole(id)}}><button className="btn btn-danger">Supprimer</button></form>}