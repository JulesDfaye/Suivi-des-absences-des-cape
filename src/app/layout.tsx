import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Suivi des absences des enseignants — IEF de Gossas", description: "Plateforme de suivi des absences des enseignants de l'élémentaire." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="fr"><body className="min-h-screen antialiased">{children}</body></html>);
}