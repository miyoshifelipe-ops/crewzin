import type { Metadata } from "next";
import { videos } from "@/lib/data";
import RegisterCTA from "@/components/RegisterCTA";

export const metadata: Metadata = {
  title: "Vídeos",
  description: "Os melhores cortes das lives da Crewzim — cada mesa vira dezenas de clipes.",
};

export default function Videos() {
  return (
    <div className="space-y-16 pb-24">
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-lime">Rede de cortes</p>
        <h1 className="text-display mt-3 text-4xl font-bold text-white sm:text-5xl">
          Os melhores momentos
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/60">
          Cada live de 6 horas vira mais de 30 clipes para TikTok, Shorts e Reels. Aqui fica
          a biblioteca dos momentos que a comunidade transformou em evento.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {videos.map((v) => (
            <div
              key={v.titulo}
              className="group overflow-hidden rounded-2xl border border-line bg-panel transition hover:border-lime/40"
            >
              <div className={`relative flex h-40 items-center justify-center bg-gradient-to-br ${v.cor}`}>
                <span className="text-5xl transition group-hover:scale-110">{v.emoji}</span>
                <span className="absolute bottom-2 right-2 rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-bold text-white">
                  {v.duracao}
                </span>
                <span className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition group-hover:opacity-100">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-lime text-xl text-bg">
                    ▶
                  </span>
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
        <p className="mt-6 text-xs text-white/40">
          Em produção, esta galeria é alimentada automaticamente pelo pipeline de cortes
          (VOD → clipes diários) com links para YouTube, TikTok e Reels.
        </p>
      </section>

      <RegisterCTA />
    </div>
  );
}
