import type { Metadata } from "next";
import { streamers } from "@/lib/data";
import StreamerCard from "@/components/StreamerCard";
import RegisterCTA from "@/components/RegisterCTA";

export const metadata: Metadata = {
  title: "Equipe",
  description: "Os seis arquétipos da Crewzim — química montada como elenco, não deixada ao acaso.",
};

export default function Equipe() {
  return (
    <div className="space-y-16 pb-24">
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-lime">A crew</p>
        <h1 className="text-display mt-3 text-4xl font-bold text-white sm:text-5xl">
          Química é elenco montado,
          <br className="hidden sm:block" /> não sorte.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/60">
          Cada membro é, ao mesmo tempo, uma persona (quem ele é para a audiência) e uma
          função (o que ele faz na dinâmica do grupo). As duplas fixas criam
          &ldquo;ships&rdquo; que a comunidade acompanha como novela.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {streamers.map((s) => (
            <StreamerCard key={s.slug} s={s} />
          ))}
        </div>
        <p className="mt-6 text-xs text-white/40">
          * Personas ilustrativas dos seis arquétipos do projeto — o casting oficial está em
          andamento. Regra nº 1 do formato: nenhuma live solo.
        </p>
      </section>

      {/* Papéis de mesa */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="rounded-2xl border border-line bg-panel p-6 sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-lime">Os papéis de mesa</p>
          <h2 className="text-display mt-2 text-3xl font-bold text-white">
            Não adianta seis carismáticos fazendo a mesma coisa
          </h2>
          <p className="mt-3 max-w-2xl text-white/60">
            Além do arquétipo, cada persona tem um papel na conversa. É esse segundo mapa
            que garante que a mesa funcione.
          </p>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr className="border-b border-line text-left text-xs font-bold uppercase tracking-wide text-white/40">
                  <th className="py-3 pr-4">Persona</th>
                  <th className="py-3 pr-4">Papel na mesa</th>
                  <th className="py-3">Com quem funciona</th>
                </tr>
              </thead>
              <tbody>
                {streamers.map((s) => (
                  <tr key={s.slug} className="border-b border-line last:border-0">
                    <td className="py-4 pr-4">
                      <p className="font-bold text-white">{s.nome}</p>
                      <p className="text-xs text-lime">{s.arquetipo}</p>
                    </td>
                    <td className="py-4 pr-4 text-white/70">{s.papelMesa}</td>
                    <td className="py-4 text-white/50">{s.duplas.join(" · ")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <RegisterCTA />
    </div>
  );
}
