import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
export type SessionUser = { id: string; name?: string|null; email?: string|null; role: string; celluleId: string|null };
export async function requireUser(): Promise<SessionUser> {
  const session = await auth();
  const user = session?.user as unknown as SessionUser|undefined;
  if (!user?.id) redirect("/connexion");
  return user;
}
export async function requireAdmin(): Promise<SessionUser> {
  const user = await requireUser();
  if (user.role !== "ADMIN_IEF") redirect("/tableau-de-bord");
  return user;
}
export const supervisorCelluleId = (u:SessionUser) => u.role==="SUPERVISOR" ? u.celluleId : null;