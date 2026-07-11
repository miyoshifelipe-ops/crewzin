import type { Metadata } from "next";
import { race, CODIGO } from "@/lib/data";
import RegisterCTA from "@/components/RegisterCTA";

export const metadata: Metadata = {
  title: "Race Mensal",
  description: "O ranking mensal da comunidade Crewzim, com premiação real revelada ao vivo.",
};

export default function Race() {
  return (
    <div className="space-y-16 pb-24">
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-coin">Race Mensal</p>
            <h1 className="text-display mt-3 text-4xl font-bold text-white sm:text-5xl">
              {race.premioTotal} em prêmios
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-white/60">
              Quem mais joga via código <span className="font-bold text-lime">{CODIGO}</span>{" "}
              sobe no ranking de {race.mes}. O resultado é revelado posição por posição, ao
              vivo, no programa A CORRIDA — último domingo do mês, 19h.
            </p>
          </div>
          <div className="rounded-2xl border border-coin/30 bg-coin/10 px-6 py-4 text-center">
            <p className="text-xs font-bold uppercase tracking-wide text-coin">Encerra em</p>
            <p className="text-display mt-1 text-2xl font-bold text-white">26/07 · 19h</p>
          </div>
        </div>
      </section>

      {/* Pódio */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-3">
          {race.entries.slice(0, 3).map((e) => (
            <div
              key={e.posicao}
              className={`rounded-2xl border p-6 text-center ${
                e.posicao === 1
                  ? "border-coin/50 bg-gradient-to-b from-coin/15 to-panel sm:order-2 sm:-translate-y-3"
                  : e.posicao === 2
                    ? "border-line bg-panel sm:order-1"
                    : "border-line bg-panel sm:order-3"
              }`}
            >
              <p className="text-4xl">{e.posicao === 1 ? "🥇" : e.posicao === 2 ? "🥈" : "🥉"}</p>
              <p className="text-display mt-3 text-xl font-bold text-white">{e.apelido}</p>
              <p className="mt-1 text-sm tabular-nums text-white/50">
                {e.pontos.toLocaleString("pt-BR")} pts
              </p>
              <p className="text-display mt-3 text-2xl font-bold text-coin">{e.premio}</p>
              {e.time && <p className="mt-2 text-xs text-white/40">{e.time}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* Tabela completa */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-2xl border border-line bg-panel">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-line bg-panel-2 text-left text-xs font-bold uppercase tracking-wide text-white/40">
                <th className="px-5 py-3">#</th>
                <th className="px-5 py-3">Jogador</th>
                <th className="hidden px-5 py-3 sm:table-cell">Time na Liga</th>
                <th className="px-5 py-3 text-right">Pontos</th>
                <th className="px-5 py-3 text-right">Prêmio</th>
              </tr>
            </thead>
            <tbody>
              {race.entries.map((e) => (
                <tr key={e.posicao} className="border-b border-line last:border-0">
                  <td
                    className={`px-5 py-4 font-bold ${e.posicao <= 3 ? "text-coin" : "text-white/40"}`}
                  >
                    {e.posicao}º
                  </td>
                  <td className="px-5 py-4 font-bold text-white">{e.apelido}</td>
                  <td className="hidden px-5 py-4 text-white/50 sm:table-cell">{e.time ?? "—"}</td>
                  <td className="px-5 py-4 text-right tabular-nums text-white/70">
                    {e.pontos.toLocaleString("pt-BR")}
                  </td>
                  <td className="px-5 py-4 text-right font-bold text-coin">{e.premio}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 max-w-3xl text-xs leading-relaxed text-white/40">
          A pontuação considera atividade rastreada via código {CODIGO} na casa parceira.
          Ranking atualizado diariamente. Participação restrita a maiores de 18 anos com
          conta verificada. Jogue com responsabilidade — a Race premia constância, nunca
          volume de perdas.
        </p>
      </section>

      <RegisterCTA />
    </div>
  );
}
