import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "VelvetMind — Comparateur beauté intelligent",
  description: "Avis + IA + Tendances TikTok/YouTube. Recos personnalisées.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
