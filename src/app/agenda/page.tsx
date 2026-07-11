import type { Metadata } from "next";
import { programas } from "@/lib/data";
import ProgramaCard from "@/components/ProgramaCard";
import Countdown from "@/components/Countdown";
import RegisterCTA from "@/components/RegisterCTA";

export const metadata: Metadata = {
  title: "Agenda",
  description: "A grade de programas fixos da Crewzim — cada um com nome, identidade e horário.",
};

const diasSemana = ["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"];

export default function Agenda() {
  return (
    <div className="space-y-16 pb-24">
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-lime">Programação</p>
            <h1 className="text-display mt-3 text-4xl font-bold text-white sm:text-5xl">
              A grade da semana
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-white/60">
              Cada programa tem nome, identidade visual e horário fixo — compromisso de
              agenda, como TV. A audiência marca o programa favorito, não &ldquo;a live&rdquo;.
            </p>
          </div>
          <Countdown />
        </div>
      </section>

      {/* Grade semanal */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="overflow-x-auto rounded-2xl border border-line bg-panel">
          <table className="w-full min-w-[720px] text-sm">
            <thead>
              <tr className="border-b border-line bg-panel-2 text-left">
                <th className="px-4 py-3 text-xs font-bold uppercase tracking-wide text-white/40">
                  Horário
                </th>
                {diasSemana.map((d) => (
                  <th
                    key={d}
                    className="px-4 py-3 text-center text-xs font-bold uppercase tracking-wide text-white/40"
                  >
                    {d}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[15, 16, 19, 20, 21].map((hora) => (
                <tr key={hora} className="border-b border-line last:border-0">
                  <td className="px-4 py-4 font-bold text-white/50">{hora}h</td>
                  {diasSemana.map((_, dia) => {
                    const prog = programas.find((p) => p.hora === hora && p.dias.includes(dia));
                    return (
                      <td key={dia} className="px-2 py-2 text-center">
                        {prog ? (
                          <span
                            className={`inline-block w-full rounded-lg px-2 py-2 text-xs font-bold ${
                              prog.noPiloto
                                ? "bg-lime/15 text-lime"
                                : "bg-white/5 text-white/40"
                            }`}
                          >
                            {prog.nome}
                          </span>
                        ) : (
                          <span className="text-white/15">—</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-white/40">
          <span className="font-bold text-lime">Verde</span> = grade do piloto (no ar) ·{" "}
          <span className="font-bold text-white/60">cinza</span> = entra na expansão
          pós-piloto · A CORRIDA acontece no último domingo do mês, às 19h.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {programas.map((p) => (
            <ProgramaCard key={p.slug} p={p} />
          ))}
        </div>
      </section>

      <RegisterCTA />
    </div>
  );
}
