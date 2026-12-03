import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { queryOne } from "@/lib/db";
import { recordAudit } from "@/lib/audit";
export const authConfig = {
  session: { strategy: "jwt" },
  pages: { signIn: "/connexion" },
  providers: [Credentials({
    credentials: { email: {}, password: {} },
    async authorize(credentials) {
      const email = String(credentials?.email ?? "").trim().toLowerCase();
      const password = String(credentials?.password ?? "");
      const user = await queryOne<any>(`SELECT * FROM users WHERE email=$1`,[email]);
      if (!user || !user.active) return null;
      if (!(await bcrypt.compare(password, user.password_hash))) return null;
      await recordAudit({ userId: user.id, action: "LOGIN", entity: "User", entityId: user.id });
      return { id: user.id, email: user.email, name: user.name, role: user.role, celluleId: user.cellule_id };
    }
  })],
  callbacks: {
    async jwt({ token, user }) { if (user) { token.role=(user as any).role; token.celluleId=(user as any).celluleId??null; } return token; },
    async session({ session, token }) { if (session.user) { (session.user as any).id=token.sub; (session.user as any).role=token.role; (session.user as any).celluleId=token.celluleId; } return session; }
  }
} as any;
export const { handlers, auth, signIn, signOut } = NextAuth(authConfig);