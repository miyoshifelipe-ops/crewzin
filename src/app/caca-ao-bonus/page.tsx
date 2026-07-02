import type { Metadata } from "next";
import BonusTracker from "@/components/BonusTracker";
import BolaoWidget from "@/components/BolaoWidget";
import RegisterCTA from "@/components/RegisterCTA";

export const metadata: Metadata = {
  title: "Caça ao Bônus",
  description: "Tracker em tempo real do Caça ao Bônus da Crewzim, com bolão da comunidade.",
};

const passos = [
  {
    n: "01",
    titulo: "A compra",
    texto: "Durante o ESQUENTA, a dupla compra bônus em vários slots. Cada compra entra no tracker na hora, com valor e provedor.",
  },
  {
    n: "02",
    titulo: "O bolão",
    texto: "Antes da abertura, o chat aposta no retorno total. Palpite mais próximo multiplica os Crew Coins.",
  },
  {
    n: "03",
    titulo: "A abertura",
    texto: "Tudo aberto junto, ao vivo, bônus por bônus. O tracker atualiza multiplicador e retorno em tempo real.",
  },
  {
    n: "04",
    titulo: "O resultado",
    texto: "Maior multiplicador, retorno total e vencedores do bolão anunciados na mesa — e o clipe vai para os cortes.",
  },
];

export default function CacaAoBonus() {
  return (
    <div className="space-y-16 pb-24">
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-lime">Mecânica de conteúdo</p>
        <h1 className="text-display mt-3 text-4xl font-bold text-white sm:text-5xl">Caça ao Bônus</h1>
        <p className="mt-4 max-w-2xl text-lg text-white/60">
          O time compra vários bônus ao longo da live e abre tudo junto no final. Um bônus
          abrindo sozinho é um vídeo — um bônus abrindo com a mesa inteira gritando é um
          acontecimento.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {passos.map((p) => (
            <div key={p.n} className="rounded-2xl border border-line bg-panel p-6">
              <p className="text-display text-3xl font-bold text-lime/40">{p.n}</p>
              <h3 className="mt-3 text-lg font-bold text-white">{p.titulo}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{p.texto}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
          <BonusTracker />
          <div className="flex flex-col gap-5">
            <BolaoWidget />
            <div className="rounded-2xl border border-line bg-panel p-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/40">
                Recordes da temporada
              </p>
              <ul className="mt-4 space-y-3 text-sm">
                {[
                  ["Maior multiplicador", "x2.412 · Mental (Caça #39)", "⚡"],
                  ["Maior retorno total", "R$ 41.280 (Caça #42)", "💰"],
                  ["Bolão mais cravado", "erro de R$ 12 · @mari_slots", "🎯"],
                  ["Mais bônus num Caça", "34 compras (Caça #45)", "📦"],
                ].map(([l, v, e]) => (
                  <li key={l as string} className="flex items-center gap-3 rounded-xl bg-panel-2 px-4 py-3">
                    <span className="text-xl">{e}</span>
                    <div>
                      <p className="text-xs text-white/45">{l}</p>
                      <p className="font-bold text-white">{v}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <RegisterCTA />
    </div>
  );
}
