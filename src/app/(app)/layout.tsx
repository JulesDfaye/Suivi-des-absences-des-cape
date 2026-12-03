import { requireUser } from "@/lib/permissions";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
export default async function AppLayout({children}:{children:React.ReactNode}){
 const user=await requireUser();
 return(<div className="app-shell"><Sidebar role={user.role}/><div className="main-area"><Header user={user}/><main className="page-content">{children}</main></div></div>)}