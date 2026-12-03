import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import LoginScreen from "./LoginScreen";
export default async function ConnexionPage(){const s=await auth();if(s?.user)redirect("/tableau-de-bord");return <LoginScreen/>}