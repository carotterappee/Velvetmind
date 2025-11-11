"use client";

import Link from "next/link";
import { Heart, ShoppingBag, LogIn, UserPlus } from "lucide-react";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({ subsets: ["latin"], weight: ["600", "700", "800"] });

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-[#faf7f5]/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Gauche : Brand + sous-nav */}
        <div className="flex min-w-0 flex-col">
          <Link href="/" className="inline-block leading-none" aria-label="VelvetMind - Accueil">
            <span className={`${playfair.className} text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight`}>
              VelvetMind
            </span>
          </Link>

          <nav className="mt-2 hidden flex-wrap gap-4 text-sm text-neutral-700 sm:flex">
            <Link href="/" className="hover:underline">Accueil</Link>
            <Link href="/tendances" className="hover:underline">Tendances</Link>
            <Link href="/comparateur" className="hover:underline">Comparateur</Link>
            <Link href="/profil" className="hover:underline">Profil Beauté</Link>
            <Link href="/a-propos" className="hover:underline">À propos</Link>
          </nav>
        </div>

        {/* Droite : Favoris / Panier / Auth */}
        <div className="ml-6 flex shrink-0 items-center gap-3">
          <Link
            href="/favoris"
            aria-label="Favoris"
            className="inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm hover:bg-white"
          >
            <Heart className="h-4 w-4" />
            <span className="hidden sm:inline">Favoris</span>
          </Link>

          <Link
            href="/panier"
            aria-label="Panier"
            className="inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm hover:bg-white"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Panier</span>
          </Link>

          <Link
            href="/login"
            className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm hover:underline"
          >
            <LogIn className="h-4 w-4" />
            <span className="hidden sm:inline">Se connecter</span>
          </Link>

          <Link
            href="/signup"
            className="inline-flex items-center gap-2 rounded-xl bg-black px-3 py-2 text-sm text-white hover:opacity-90"
          >
            <UserPlus className="h-4 w-4" />
            <span>Créer un compte</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
