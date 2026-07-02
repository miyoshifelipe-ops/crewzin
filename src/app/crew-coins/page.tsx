import type { Metadata } from "next";
import { ganharCoins, loja, niveis, CODIGO } from "@/lib/data";
import RegisterCTA from "@/components/RegisterCTA";

export const metadata: Metadata = {
  title: "Crew Coins",
  description: "A economia de fidelidade da Crewzim: assistir, interagir e torcer viram recompensas.",
};

export default function CrewCoins() {
  return (
    <div className="space-y-16 pb-24">
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-coin">
          Economia da comunidade
        </p>
        <h1 className="text-display mt-3 text-4xl font-bold text-white sm:text-5xl">
          Crew Coins <span className="text-coin">🪙</span>
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/60">
          Sua presença vale moeda. Assistir, interagir e acertar palpites geram Crew Coins —
          que você troca por rifas, experiências na live, merch e bônus na própria casa
          parceira.
        </p>
      </section>

      {/* Como ganhar */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="text-display text-2xl font-bold text-white">Como ganhar</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ganharCoins.map((g) => (
            <div key={g.acao} className="flex gap-4 rounded-2xl border border-line bg-panel p-5">
              <span className="text-3xl">{g.icone}</span>
              <div>
                <h3 className="font-bold text-white">{g.acao}</h3>
                <p className="mt-1 text-sm text-white/55">{g.regra}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Loja */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-display text-2xl font-bold text-white">Loja da crew</h2>
            <p className="mt-2 max-w-xl text-white/60">
              Resgates abertos para Membros (cadastro via código {CODIGO} + Discord).
            </p>
          </div>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {loja.map((item) => (
            <div
              key={item.nome}
              className={`flex flex-col rounded-2xl border bg-panel p-6 ${
                item.destaque ? "border-coin/40" : "border-line"
              }`}
            >
              <div className="flex items-start justify-between">
                <span className="text-4xl">{item.icone}</span>
                <span className="rounded-full bg-panel-2 px-2.5 py-1 text-[10px] font-bold text-white/50">
                  {item.categoria.toUpperCase()}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-bold text-white">{item.nome}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-white/55">{item.descricao}</p>
              <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                <p className="text-display text-xl font-bold text-coin">
                  {item.preco.toLocaleString("pt-BR")} <span className="text-sm">coins</span>
                </p>
                <button className="rounded-full bg-white/10 px-4 py-2 text-xs font-bold text-white transition hover:bg-coin hover:text-bg">
                  Resgatar
                </button>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-white/40">
          Recompensas vinculadas à plataforma exigem conta ativa e verificada na casa
          parceira (18+). Mecânicas sujeitas a validação conforme regulação SPA/MF.
        </p>
      </section>

      {/* Níveis */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="text-display text-2xl font-bold text-white">Níveis de pertencimento</h2>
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

      {/* Loop */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="rounded-3xl border border-line bg-panel p-8 sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-lime">
            O loop completo da comunidade
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm font-medium">
            {[
              "Programa fixo traz de volta",
              "A mesa segura na live",
              "Coins premiam a presença",
              "Recompensas ativam a conta",
              "A Liga cria pertencimento",
              "A comunidade traz o próximo espectador",
            ].map((etapa, i, arr) => (
              <span key={etapa} className="flex items-center gap-3">
                <span className="rounded-full border border-line bg-panel-2 px-4 py-2 text-white/75">
                  {etapa}
                </span>
                {i < arr.length - 1 && <span className="text-lime">→</span>}
              </span>
            ))}
          </div>
        </div>
      </section>

      <RegisterCTA />
    </div>
  );
}
