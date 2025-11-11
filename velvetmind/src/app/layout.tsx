import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import SiteHeader from "@/components/ui/site-header";
  
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "VelvetMind — Comparateur beauté intelligent",
  description: "Avis + IA + Tendances TikTok/YouTube. Recos personnalisées.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className={`${inter.className} bg-[#faf7f5]`}>
        <SiteHeader />
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}
