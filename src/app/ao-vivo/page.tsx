import type { Metadata } from "next";
import { streamers, programas, CODIGO } from "@/lib/data";
import BonusTracker from "@/components/BonusTracker";
import Countdown from "@/components/Countdown";
import RegisterCTA from "@/components/RegisterCTA";

export const metadata: Metadata = {
  title: "Ao Vivo",
  description: "Assista à mesa da Crewzim ao vivo na Kick e no YouTube.",
};

export default function AoVivo() {
  const mesa = streamers.filter((s) => s.aoVivo);
  const programaAtual = programas.find((p) => p.slug === "esquenta");

  return (
    <div className="space-y-16 pb-24">
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-live/40 bg-live/10 px-4 py-1.5 text-xs font-bold text-live">
              <span className="dot-live h-2 w-2 rounded-full bg-live" /> AO VIVO ·{" "}
              {programaAtual?.nome ?? "MESA CREWZIM"}
            </p>
            <h1 className="text-display mt-4 text-4xl font-bold text-white sm:text-5xl">
              A mesa está no ar
            </h1>
          </div>
          <div className="flex gap-3">
            <a
              href="https://kick.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-lime px-5 py-2.5 text-sm font-bold text-bg transition hover:brightness-110"
            >
              Abrir na Kick
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-line px-5 py-2.5 text-sm font-medium text-white/80 transition hover:border-lime/50 hover:text-lime"
            >
              Abrir no YouTube
            </a>
          </div>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-[1.6fr_1fr]">
          {/* Player — em produção, embed da Kick/YouTube */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-line bg-panel">
            <div className="relative flex aspect-video items-center justify-center bg-gradient-to-br from-lime/10 via-panel-2 to-panel">
              <div className="text-center">
                <p className="text-6xl">🎥</p>
                <p className="text-display mt-4 text-2xl font-bold text-white">
                  Player da transmissão
                </p>
                <p className="mx-auto mt-2 max-w-sm text-sm text-white/50">
                  Em produção, este espaço recebe o embed oficial da Kick (principal) com
                  fallback para o YouTube.
                </p>
              </div>
              {/* Zona 3 do overlay: código sempre visível */}
              <div className="absolute left-0 right-0 top-0 flex items-center justify-between bg-black/50 px-4 py-2 text-xs">
                <span className="font-bold text-white">
                  CREW<span className="text-lime">ZIM</span>
                </span>
                <span className="text-white/70">
                  Código: <span className="font-bold text-lime">{CODIGO}</span>
                </span>
                <span className="rounded border border-white/25 px-1.5 py-0.5 font-bold text-white/70">
                  18+
                </span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-black/50 px-4 py-2 text-center text-[11px] text-white/60">
                Jogue com responsabilidade · próximo programa: MESA QUENTE às 19h
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-4 border-t border-line px-5 py-4">
              <p className="text-sm text-white/60">Na mesa:</p>
              {mesa.map((s) => (
                <span key={s.slug} className="flex items-center gap-2">
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br ${s.cor} text-xs font-bold text-white`}
                  >
                    {s.iniciais}
                  </span>
                  <span className="text-sm font-bold text-white">{s.nome}</span>
                </span>
              ))}
              <span className="ml-auto flex items-center gap-2 text-sm text-white/50">
                <span className="dot-live h-2 w-2 rounded-full bg-live" /> 2.140 assistindo
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <Countdown />
            <div className="flex-1 rounded-2xl border border-line bg-panel p-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/40">
                Chat da comunidade
              </p>
              <div className="mt-4 space-y-3 text-sm">
                {[
                  ["brunogiros", "VAI ZÉ AZAR 🔥🔥"],
                  ["mari_slots", "bolão fechado em 12k, confia"],
                  ["tourodabet", "esse Le Bandit paga hoje"],
                  ["paty.aposta", "streak de 9 dias, coins dobrados 🪙"],
                  ["ninadagreen", "quem é time Luh levanta a mão 🙋"],
                ].map(([user, msg]) => (
                  <p key={user as string} className="leading-snug">
                    <span className="font-bold text-lime">{user}:</span>{" "}
                    <span className="text-white/70">{msg}</span>
                  </p>
                ))}
              </div>
              <p className="mt-4 border-t border-line pt-3 text-xs text-white/35">
                O chat oficial acontece na Kick e no Discord. Este painel é ilustrativo.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <BonusTracker />
      </section>

      <RegisterCTA />
    </div>
  );
}
