import Link from "next/link";
import { canais, CODIGO } from "@/lib/data";

const frases = [
  "Jogue com responsabilidade.",
  "Apostas são entretenimento, não fonte de renda.",
  "Conteúdo destinado a maiores de 18 anos.",
  "Defina limites antes de jogar.",
  "Se o jogo deixou de ser diversão, procure ajuda: jogadoresanonimos.com.br",
  "Nunca aposte o que você não pode perder.",
];

export default function Footer() {
  const ticker = [...frases, ...frases];
  return (
    <footer className="border-t border-line">
      {/* Ticker de jogo responsável — Zona 5 do overlay, replicada no site */}
      <div className="overflow-hidden border-b border-line bg-panel py-2">
        <div className="ticker-track flex w-max gap-12 whitespace-nowrap text-xs text-white/50">
          {ticker.map((f, i) => (
            <span key={i} className="flex items-center gap-2">
              <span className="text-lime">18+</span> {f}
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="text-display text-2xl font-bold text-white">
            CREW<span className="text-lime">ZIM</span>
          </p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-white/55">
            A primeira media house de iGaming streaming do Brasil. Um time com química de
            verdade, programação fixa e uma comunidade que torce junto.
          </p>
          <p className="mt-4 text-xs text-white/40">
            Use o código <span className="font-bold text-lime">{CODIGO}</span> ao se
            cadastrar na casa parceira para apoiar a crew e liberar seus Crew Coins.
          </p>
        </div>

        <div>
          <p className="text-sm font-bold text-white">Navegue</p>
          <ul className="mt-3 space-y-2 text-sm text-white/55">
            <li><Link className="hover:text-lime" href="/ao-vivo">Ao Vivo</Link></li>
            <li><Link className="hover:text-lime" href="/agenda">Agenda de programas</Link></li>
            <li><Link className="hover:text-lime" href="/equipe">Equipe</Link></li>
            <li><Link className="hover:text-lime" href="/batalhas">Batalhas</Link></li>
            <li><Link className="hover:text-lime" href="/liga">Liga da Crewzim</Link></li>
            <li><Link className="hover:text-lime" href="/jogo-responsavel">Jogo Responsável</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-bold text-white">Canais</p>
          <ul className="mt-3 space-y-2 text-sm text-white/55">
            {canais.map((c) => (
              <li key={c.nome}>
                <a className="hover:text-lime" href={c.url} target="_blank" rel="noopener noreferrer">
                  {c.nome} <span className="text-white/30">{c.handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-white/40 sm:px-6 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Crewzim Media House. Todos os direitos reservados.</p>
          <p>
            Conteúdo 18+. Apostas envolvem risco. Operação adequada à regulamentação
            SPA/MF e às diretrizes do CONAR.
          </p>
        </div>
      </div>
    </footer>
  );
}
