"use client";
import { deleteAbsence } from "./actions";
export default function DeleteAbsence({id}:{id:string}){return<form action={async()=>{if(confirm("Supprimer cette absence ?"))await deleteAbsence(id)}}><button className="btn btn-danger">Supprimer</button></form>}