import type { Metadata } from "next";
import { liga, niveis } from "@/lib/data";
import RegisterCTA from "@/components/RegisterCTA";

export const metadata: Metadata = {
  title: "Liga da Crewzim",
  description: "A cada temporada, os streamers viram capitães e draftam a comunidade para seus times.",
};

export default function Liga() {
  const maxPontos = Math.max(...liga.times.map((t) => t.pontos));

  return (
    <div className="space-y-16 pb-24">
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-lime">
          {liga.temporada} · {liga.periodo}
        </p>
        <h1 className="text-display mt-3 text-4xl font-bold text-white sm:text-5xl">
          Liga da Crewzim
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/60">
          A cada temporada de dois meses, os streamers viram capitães e draftam membros da
          comunidade para seus times. Presença, bolões e desafios coletivos valem pontos.
          Você deixa de assistir a streamers — e passa a torcer pelo seu time.
        </p>
        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          <span className="rounded-full border border-line px-4 py-2 text-white/60">
            🏆 {liga.premiacao}
          </span>
          <span className="rounded-full border border-line px-4 py-2 text-white/60">
            📅 {liga.fase}
          </span>
        </div>
      </section>

      {/* Classificação */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="text-display text-2xl font-bold text-white">Classificação</h2>
        <div className="mt-6 space-y-4">
          {liga.times.map((t, i) => (
            <div key={t.nome} className="rounded-2xl border border-line bg-panel p-5">
              <div className="flex flex-wrap items-center gap-4">
                <span className="text-display w-8 text-2xl font-bold text-white/30">{i + 1}º</span>
                <span className={`h-4 w-4 rounded-full ${t.cor}`} />
                <div className="min-w-0 flex-1">
                  <p className="text-display text-lg font-bold text-white">{t.nome}</p>
                  <p className="text-xs text-white/45">
                    Capitão: {t.capitao} · {t.membros} torcedores · {t.vitorias} desafios vencidos
                  </p>
                </div>
                <p className="text-display text-2xl font-bold tabular-nums text-white">
                  {t.pontos.toLocaleString("pt-BR")}
                  <span className="ml-1 text-xs font-medium text-white/40">pts</span>
                </p>
              </div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-panel-2">
                <div
                  className={`h-full rounded-full ${t.cor}`}
                  style={{ width: `${(t.pontos / maxPontos) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Como funciona */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              titulo: "O draft",
              texto: "Na abertura da temporada, os capitães draftam membros ativos do Discord ao vivo — como no IDL Kings. Cair no draft já é status.",
              icone: "🎤",
            },
            {
              titulo: "Os pontos",
              texto: "Presença nas lives, acertos no bolão, quizzes e desafios coletivos somam para o time. Constância vale mais que sorte.",
              icone: "📈",
            },
            {
              titulo: "A final",
              texto: "Final ao vivo com premiação real no encerramento da temporada. O time campeão leva a taça — e um baú de Crew Coins para cada torcedor.",
              icone: "🏆",
            },
          ].map((c) => (
            <div key={c.titulo} className="rounded-2xl border border-line bg-panel p-6">
              <p className="text-3xl">{c.icone}</p>
              <h3 className="mt-3 text-lg font-bold text-white">{c.titulo}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{c.texto}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Níveis de pertencimento */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="text-display text-2xl font-bold text-white">Do espectador ao VIP</h2>
        <p className="mt-2 max-w-2xl text-white/60">
          A Liga é o topo de uma jornada de pertencimento que começa no primeiro minuto
          assistido.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {niveis.map((n, i) => (
            <div key={n.nome} className={`rounded-2xl border-2 ${n.cor} bg-panel p-6`}>
              <p className="text-xs font-bold text-white/35">NÍVEL {i + 1}</p>
              <h3 className="text-display mt-1 text-xl font-bold text-white">{n.nome}</h3>
              <p className="mt-2 text-xs text-white/45">{n.quem}</p>
              <p className="mt-3 border-t border-line pt-3 text-sm text-white/65">{n.destrava}</p>
            </div>
          ))}
        </div>
      </section>

      <RegisterCTA />
    </div>
  );
}
