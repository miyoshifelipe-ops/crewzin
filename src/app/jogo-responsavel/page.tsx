import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Jogo Responsável",
  description: "Os princípios inegociáveis da Crewzim: público adulto, jogo consciente e transparência.",
};

const principios = [
  {
    titulo: "Público adulto — sempre",
    texto: "Selo 18+ permanente no overlay de todas as transmissões e em todo o site. Nossa comunicação nunca se dirige a menores de idade.",
    icone: "🔞",
  },
  {
    titulo: "Sem promessa de lucro",
    texto: "Aposta não é investimento nem fonte de renda. Nenhum conteúdo da Crewzim promete ganhos — e mostramos as perdas tanto quanto os ganhos.",
    icone: "🚫",
  },
  {
    titulo: "Jogo como entretenimento",
    texto: "Mensagens de jogo responsável integradas ao roteiro de toda sessão e ao ticker permanente do rodapé das lives.",
    icone: "🎭",
  },
  {
    titulo: "Conduta padronizada",
    texto: "Todos os streamers seguem um manual de conduta ao vivo, com regras claras sobre o que pode e o que não pode ser dito.",
    icone: "📋",
  },
];

const sinais = [
  "Você joga para recuperar perdas anteriores",
  "O jogo compromete contas, trabalho ou relações",
  "Você esconde de pessoas próximas quanto joga",
  "Você sente ansiedade quando não está jogando",
  "Você aposta mais do que planejou, com frequência",
  "O jogo deixou de ser diversão",
];

export default function JogoResponsavel() {
  return (
    <div className="space-y-16 pb-24">
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-lime">Compliance</p>
        <h1 className="text-display mt-3 text-4xl font-bold text-white sm:text-5xl">
          Jogo responsável
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/60">
          Nosso conteúdo mostra os dois lados do jogo. A Crewzim nasce adequada à
          regulamentação brasileira (SPA/MF) e às diretrizes do CONAR — e trata jogo
          responsável como parte do formato, não como letra miúda.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2">
          {principios.map((p) => (
            <div key={p.titulo} className="rounded-2xl border border-line bg-panel p-6">
              <p className="text-3xl">{p.icone}</p>
              <h3 className="mt-3 text-lg font-bold text-white">{p.titulo}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{p.texto}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-line bg-panel p-8">
            <h2 className="text-display text-2xl font-bold text-white">
              Sinais de alerta
            </h2>
            <p className="mt-2 text-sm text-white/55">
              Se você se identifica com um ou mais destes sinais, é hora de fazer uma pausa:
            </p>
            <ul className="mt-5 space-y-3">
              {sinais.map((s) => (
                <li key={s} className="flex items-start gap-3 text-sm text-white/70">
                  <span className="mt-0.5 text-live">⚠</span> {s}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-5">
            <div className="flex-1 rounded-2xl border border-lime/30 bg-gradient-to-br from-lime/10 to-panel p-8">
              <h2 className="text-display text-2xl font-bold text-white">Onde buscar ajuda</h2>
              <ul className="mt-5 space-y-4 text-sm">
                <li>
                  <p className="font-bold text-white">Jogadores Anônimos Brasil</p>
                  <a
                    href="https://jogadoresanonimos.com.br"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lime hover:underline"
                  >
                    jogadoresanonimos.com.br
                  </a>
                </li>
                <li>
                  <p className="font-bold text-white">CVV — Centro de Valorização da Vida</p>
                  <p className="text-white/60">
                    Ligue 188 (24h, gratuito) ·{" "}
                    <a
                      href="https://cvv.org.br"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lime hover:underline"
                    >
                      cvv.org.br
                    </a>
                  </p>
                </li>
                <li>
                  <p className="font-bold text-white">Autoexclusão e limites</p>
                  <p className="text-white/60">
                    Toda casa licenciada pela SPA/MF oferece ferramentas de limite de
                    depósito, pausa e autoexclusão. Use-as.
                  </p>
                </li>
              </ul>
            </div>
            <div className="rounded-2xl border border-line bg-panel p-6">
              <p className="text-sm leading-relaxed text-white/55">
                <span className="font-bold text-white">Regras práticas da crew:</span>{" "}
                defina um valor antes de começar e pare quando ele acabar · nunca jogue para
                recuperar perdas · aposta não paga boleto · quem decide parar hoje, joga de
                novo amanhã.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
