"use client";
import { deleteCellule } from "./actions";
export default function DeleteCellule({id}:{id:string}){return<form action={async()=>{if(confirm("Supprimer cette cellule ?"))await deleteCellule(id)}}><button className="btn btn-danger">Supprimer</button></form>}