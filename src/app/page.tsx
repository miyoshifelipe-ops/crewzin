import Link from "next/link";
import { streamers, programas, race, liga, videos, CODIGO } from "@/lib/data";
import SectionTitle from "@/components/SectionTitle";
import StreamerCard from "@/components/StreamerCard";
import ProgramaCard from "@/components/ProgramaCard";
import Countdown from "@/components/Countdown";
import BonusTracker from "@/components/BonusTracker";
import RegisterCTA from "@/components/RegisterCTA";

export default function Home() {
  const aoVivo = streamers.filter((s) => s.aoVivo);

  return (
    <div className="space-y-24 pb-24">
      {/* ---------- HERO ---------- */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(800px_400px_at_50%_-10%,rgba(201,247,58,0.12),transparent_70%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:py-28">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-live/40 bg-live/10 px-4 py-1.5 text-xs font-bold text-live">
              <span className="dot-live h-2 w-2 rounded-full bg-live" />
              {aoVivo.length > 0
                ? `AO VIVO AGORA · ${aoVivo.map((s) => s.nome).join(" + ")} na mesa`
                : "PRÓXIMA LIVE EM BREVE"}
            </p>
            <h1 className="text-display mt-6 text-5xl font-bold leading-[1.05] text-white sm:text-6xl lg:text-7xl">
              A mesa mais
              <br />
              <span className="text-lime">quente</span> do Brasil.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/60">
              A Crewzim é a primeira media house de iGaming streaming do país: um time com
              química de verdade, programas com hora marcada e uma comunidade que torce
              junto. O produto não é o slot — é a reação coletiva ao slot.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/ao-vivo"
                className="rounded-full bg-lime px-8 py-4 text-base font-bold text-bg transition hover:brightness-110"
              >
                ▶ Assistir agora
              </Link>
              <Link
                href="/agenda"
                className="rounded-full border border-line px-8 py-4 text-base font-medium text-white/80 transition hover:border-lime/50 hover:text-lime"
              >
                Ver a grade
              </Link>
            </div>
            <div className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-line pt-8">
              {[
                ["14h/dia", "no ar em revezamento"],
                ["6", "programas com hora fixa"],
                ["1 código", `${CODIGO} — rastreado`],
              ].map(([v, l]) => (
                <div key={l}>
                  <p className="text-display text-2xl font-bold text-white">{v}</p>
                  <p className="mt-1 text-xs text-white/45">{l}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <Countdown />
            <div className="rounded-2xl border border-line bg-panel p-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/40">
                Na mesa agora
              </p>
              <div className="mt-4 space-y-3">
                {(aoVivo.length ? aoVivo : streamers.slice(0, 2)).map((s) => (
                  <div key={s.slug} className="flex items-center gap-3">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${s.cor} text-sm font-bold text-white`}
                    >
                      {s.iniciais}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-white">{s.nome}</p>
                      <p className="truncate text-xs text-white/45">{s.arquetipo} · {s.papelMesa}</p>
                    </div>
                    {s.aoVivo && (
                      <span className="dot-live h-2 w-2 shrink-0 rounded-full bg-live" />
                    )}
                  </div>
                ))}
              </div>
              <Link
                href="/equipe"
                className="mt-5 block rounded-xl border border-line py-2.5 text-center text-sm font-medium text-white/70 transition hover:border-lime/50 hover:text-lime"
              >
                Conhecer a crew completa →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- GRADE ---------- */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle
          overline="Programação"
          titulo="Programas com nome e hora marcada"
          descricao="Você não sintoniza 'na live' — você marca na agenda o seu programa favorito, como TV. Compromisso de grade é o que cria hábito."
          href="/agenda"
          hrefLabel="Agenda completa"
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {programas.filter((p) => p.noPiloto).map((p) => (
            <ProgramaCard key={p.slug} p={p} />
          ))}
        </div>
      </section>

      {/* ---------- CAÇA AO BÔNUS ---------- */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle
          overline="Tracker em tempo real"
          titulo="Caça ao Bônus"
          descricao="O time compra bônus ao longo da live e abre tudo junto no final. Acompanhe cada compra, cada abertura e o bolão do chat — tudo aqui."
          href="/caca-ao-bonus"
          hrefLabel="Tracker completo"
        />
        <div className="mt-10">
          <BonusTracker compacto />
        </div>
      </section>

      {/* ---------- EQUIPE ---------- */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle
          overline="A crew"
          titulo="Seis arquétipos, uma química"
          descricao="Química não é sorte — é elenco montado. Cada membro é uma persona para a audiência e uma função na dinâmica da mesa."
          href="/equipe"
          hrefLabel="Ver equipe"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {streamers.slice(0, 3).map((s) => (
            <StreamerCard key={s.slug} s={s} />
          ))}
        </div>
      </section>

      {/* ---------- RACE + LIGA ---------- */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-line bg-panel p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-coin">Race Mensal</p>
            <h3 className="text-display mt-2 text-2xl font-bold text-white">
              {race.premioTotal} em prêmios · {race.mes}
            </h3>
            <ul className="mt-6 space-y-3">
              {race.entries.slice(0, 3).map((e) => (
                <li key={e.posicao} className="flex items-center gap-4 rounded-xl bg-panel-2 px-4 py-3">
                  <span
                    className={`text-display text-xl font-bold ${
                      e.posicao === 1 ? "text-coin" : "text-white/40"
                    }`}
                  >
                    {e.posicao}º
                  </span>
                  <span className="flex-1 text-sm font-bold text-white">{e.apelido}</span>
                  <span className="text-sm tabular-nums text-white/50">
                    {e.pontos.toLocaleString("pt-BR")} pts
                  </span>
                  <span className="text-sm font-bold text-coin">{e.premio}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/race"
              className="mt-6 block rounded-xl border border-line py-3 text-center text-sm font-medium text-white/70 transition hover:border-coin/50 hover:text-coin"
            >
              Ranking completo →
            </Link>
          </div>

          <div className="rounded-2xl border border-line bg-panel p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-lime">
              Liga da Crewzim · {liga.temporada}
            </p>
            <h3 className="text-display mt-2 text-2xl font-bold text-white">
              Deixe de assistir. Passe a torcer.
            </h3>
            <ul className="mt-6 space-y-3">
              {liga.times.slice(0, 3).map((t, i) => (
                <li key={t.nome} className="flex items-center gap-4 rounded-xl bg-panel-2 px-4 py-3">
                  <span className={`h-3 w-3 rounded-full ${t.cor}`} />
                  <span className="flex-1 text-sm font-bold text-white">{t.nome}</span>
                  <span className="text-xs text-white/45">{t.membros} torcedores</span>
                  <span className="text-display text-lg font-bold tabular-nums text-white">
                    {t.pontos.toLocaleString("pt-BR")}
                  </span>
                  {i === 0 && <span className="text-xs font-bold text-lime">LÍDER</span>}
                </li>
              ))}
            </ul>
            <Link
              href="/liga"
              className="mt-6 block rounded-xl border border-line py-3 text-center text-sm font-medium text-white/70 transition hover:border-lime/50 hover:text-lime"
            >
              Ver a Liga →
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- VÍDEOS ---------- */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle
          overline="Cortes"
          titulo="Os momentos que viraram evento"
          descricao="Cada live de 6 horas vira mais de 30 clipes. Estes são os que a comunidade não para de compartilhar."
          href="/videos"
          hrefLabel="Todos os vídeos"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {videos.slice(0, 4).map((v) => (
            <div
              key={v.titulo}
              className="group overflow-hidden rounded-2xl border border-line bg-panel transition hover:border-lime/40"
            >
              <div className={`relative flex h-36 items-center justify-center bg-gradient-to-br ${v.cor}`}>
                <span className="text-5xl transition group-hover:scale-110">{v.emoji}</span>
                <span className="absolute bottom-2 right-2 rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-bold text-white">
                  {v.duracao}
                </span>
              </div>
              <div className="p-4">
                <p className="text-xs font-bold text-lime">{v.programa}</p>
                <p className="mt-1 line-clamp-2 text-sm font-medium text-white">{v.titulo}</p>
                <p className="mt-2 text-xs text-white/40">{v.views} visualizações</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <RegisterCTA />
    </div>
  );
}
