import type { Metadata } from "next";
import Link from "next/link";
import RegisterCTA from "@/components/RegisterCTA";

export const metadata: Metadata = {
  title: "Batalhas",
  description: "Batalhas 1×1 da Crewzim: mesmo slot, maior multiplicador vence, o chat torce por lados.",
};

const historico = [
  {
    data: "30/06",
    slot: "Le Bandit",
    a: { nome: "Nexus", multi: 184.2 },
    b: { nome: "Zé Azar", multi: 12.6 },
    torcida: "62% Nexus",
  },
  {
    data: "25/06",
    slot: "Gates of Olympus",
    a: { nome: "Vozão", multi: 96.4 },
    b: { nome: "Pedrão", multi: 310.8 },
    torcida: "55% Vozão",
  },
  {
    data: "23/06",
    slot: "Sugar Rush",
    a: { nome: "Luh", multi: 448.0 },
    b: { nome: "Zé Azar", multi: 71.3 },
    torcida: "58% Luh",
  },
  {
    data: "18/06",
    slot: "Wanted Dead or a Wild",
    a: { nome: "Professor", multi: 205.5 },
    b: { nome: "Nexus", multi: 198.1 },
    torcida: "51% Nexus",
  },
];

export default function Batalhas() {
  return (
    <div className="space-y-16 pb-24">
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-live">Evento, não só stream</p>
        <h1 className="text-display mt-3 text-4xl font-bold text-white sm:text-5xl">Batalhas</h1>
        <p className="mt-4 max-w-2xl text-lg text-white/60">
          Dois membros jogam o mesmo slot ao vivo; quem bate o maior multiplicador vence.
          O chat escolhe lados, torce e acompanha o placar central no split-screen.
        </p>
      </section>

      {/* Próxima batalha */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-3xl border border-live/30 bg-gradient-to-br from-live/10 via-panel to-panel p-8 sm:p-12">
          <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-live">
            Próxima batalha · O DUELO · quinta, 21h
          </p>
          <div className="mt-8 grid items-center gap-8 sm:grid-cols-[1fr_auto_1fr]">
            <div className="text-center">
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-lime-400/30 via-emerald-500/20 to-transparent">
                <span className="text-display text-3xl font-bold text-white">VZ</span>
              </div>
              <p className="text-display mt-4 text-2xl font-bold text-white">Vozão</p>
              <p className="text-xs text-white/45">O Narrador · 7 vitórias</p>
            </div>
            <p className="text-display text-center text-5xl font-bold text-live">VS</p>
            <div className="text-center">
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400/30 via-red-500/20 to-transparent">
                <span className="text-display text-3xl font-bold text-white">ZA</span>
              </div>
              <p className="text-display mt-4 text-2xl font-bold text-white">Zé Azar</p>
              <p className="text-xs text-white/45">O Azarão · 2 vitórias</p>
            </div>
          </div>
          <p className="mt-8 text-center text-sm text-white/55">
            O slot desta batalha será escolhido pela comunidade —{" "}
            <Link href="/crew-coins" className="font-bold text-lime hover:underline">
              resgate com Crew Coins
            </Link>{" "}
            e defina o jogo.
          </p>
        </div>
      </section>

      {/* Histórico */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="text-display text-2xl font-bold text-white">Últimas batalhas</h2>
        <div className="mt-6 space-y-3">
          {historico.map((b) => {
            const vencedorA = b.a.multi > b.b.multi;
            return (
              <div
                key={`${b.data}-${b.slot}`}
                className="grid items-center gap-3 rounded-2xl border border-line bg-panel px-5 py-4 sm:grid-cols-[64px_1fr_auto_1fr_auto]"
              >
                <p className="text-xs font-bold text-white/40">{b.data}</p>
                <div className={`text-right ${vencedorA ? "" : "opacity-50"}`}>
                  <p className="font-bold text-white">
                    {vencedorA && <span className="mr-1 text-xs text-coin">👑</span>}
                    {b.a.nome}
                  </p>
                  <p className={`text-sm tabular-nums ${vencedorA ? "text-lime" : "text-white/50"}`}>
                    {b.a.multi.toFixed(1)}x
                  </p>
                </div>
                <p className="text-center text-xs font-bold text-white/30">×</p>
                <div className={vencedorA ? "opacity-50" : ""}>
                  <p className="font-bold text-white">
                    {!vencedorA && <span className="mr-1 text-xs text-coin">👑</span>}
                    {b.b.nome}
                  </p>
                  <p className={`text-sm tabular-nums ${!vencedorA ? "text-lime" : "text-white/50"}`}>
                    {b.b.multi.toFixed(1)}x
                  </p>
                </div>
                <div className="text-right text-xs text-white/45">
                  <p className="font-medium text-white/70">{b.slot}</p>
                  <p>torcida: {b.torcida}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <RegisterCTA />
    </div>
  );
}
