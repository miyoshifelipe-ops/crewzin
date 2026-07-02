import { CODIGO } from "@/lib/data";

export default function RegisterCTA() {
  return (
    <section id="cadastro" className="mx-auto max-w-7xl px-4 sm:px-6">
      <div className="relative overflow-hidden rounded-3xl border border-lime/30 bg-gradient-to-br from-lime/15 via-panel to-panel p-8 sm:p-12">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-lime/10 blur-3xl" />
        <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-lime">
              Jogue junto com a crew
            </p>
            <h2 className="text-display mt-2 text-3xl font-bold text-white sm:text-4xl">
              Cadastre-se com o código{" "}
              <span className="rounded-lg bg-lime px-3 py-1 text-bg">{CODIGO}</span>
            </h2>
            <p className="mt-3 max-w-xl text-white/65">
              O cadastro via código libera seus Crew Coins plenos, os bolões do Caça ao
              Bônus, as rifas semanais e sua vaga na Race Mensal — e é o que mantém a
              crew no ar.
            </p>
            <p className="mt-3 text-xs text-white/40">
              18+ · Jogue com responsabilidade · Apostas envolvem risco
            </p>
          </div>
          <a
            href="#cadastro"
            className="shrink-0 rounded-full bg-lime px-8 py-4 text-base font-bold text-bg transition hover:brightness-110"
          >
            Criar conta na casa parceira →
          </a>
        </div>
      </div>
    </section>
  );
}
