"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CODIGO } from "@/lib/data";

const links = [
  { href: "/ao-vivo", label: "Ao Vivo" },
  { href: "/agenda", label: "Agenda" },
  { href: "/equipe", label: "Equipe" },
  { href: "/caca-ao-bonus", label: "Caça ao Bônus" },
  { href: "/race", label: "Race" },
  { href: "/liga", label: "Liga" },
  { href: "/crew-coins", label: "Crew Coins" },
  { href: "/videos", label: "Vídeos" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="text-display text-xl font-bold tracking-tight text-white">
            CREW<span className="text-lime">ZIM</span>
          </span>
          <span className="rounded border border-line px-1.5 py-0.5 text-[10px] font-bold text-white/60">
            18+
          </span>
        </Link>

        <nav className="ml-4 hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                pathname === l.href
                  ? "bg-white/10 text-white"
                  : "text-white/60 hover:bg-white/5 hover:text-white"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <Link
            href="/ao-vivo"
            className="hidden items-center gap-2 rounded-full border border-live/40 bg-live/10 px-3 py-1.5 text-xs font-bold text-live sm:flex"
          >
            <span className="dot-live h-2 w-2 rounded-full bg-live" />
            AO VIVO
          </Link>
          <a
            href="#cadastro"
            className="rounded-full bg-lime px-4 py-2 text-sm font-bold text-bg transition hover:brightness-110"
          >
            Código {CODIGO}
          </a>
          <button
            aria-label="Abrir menu"
            onClick={() => setOpen(!open)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-white/70 lg:hidden"
          >
            <span className="text-lg">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-line bg-bg px-4 py-3 lg:hidden">
          <div className="grid grid-cols-2 gap-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                  pathname === l.href ? "bg-white/10 text-white" : "text-white/70"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/jogo-responsavel"
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-white/70"
            >
              Jogo Responsável
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
