"use client";
import { deleteUser } from "./actions";
export default function DeleteUser({id,currentUserId}:{id:string;currentUserId:string}){return<form action={async()=>{if(confirm("Supprimer cet utilisateur ?"))await deleteUser(id,currentUserId)}}><button className="btn btn-danger">Supprimer</button></form>}