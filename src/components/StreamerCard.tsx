import type { Streamer } from "@/lib/data";

export default function StreamerCard({ s }: { s: Streamer }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-line bg-panel transition hover:border-lime/40">
      <div className={`relative flex h-44 items-center justify-center bg-gradient-to-br ${s.cor}`}>
        <span className="text-display text-6xl font-bold text-white/90">{s.iniciais}</span>
        {s.aoVivo && (
          <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-live px-2.5 py-1 text-[10px] font-bold text-white">
            <span className="dot-live h-1.5 w-1.5 rounded-full bg-white" /> AO VIVO
          </span>
        )}
        {s.piloto && (
          <span className="absolute right-3 top-3 rounded-full border border-white/20 bg-black/40 px-2.5 py-1 text-[10px] font-bold text-white/80">
            ELENCO PILOTO
          </span>
        )}
      </div>
      <div className="p-5">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="text-display text-xl font-bold text-white">{s.nome}</h3>
          <span className="text-xs font-bold uppercase tracking-wider text-lime">{s.arquetipo}</span>
        </div>
        <p className="mt-1 text-xs font-medium text-white/45">{s.papelMesa}</p>
        <p className="mt-3 text-sm leading-relaxed text-white/60">{s.bio}</p>
        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-line pt-4 text-center">
          <div>
            <p className="text-sm font-bold text-white">{s.stats.seguidores}</p>
            <p className="text-[10px] uppercase tracking-wide text-white/40">Seguidores</p>
          </div>
          <div>
            <p className="text-sm font-bold text-white">{s.stats.viewersMedios}</p>
            <p className="text-[10px] uppercase tracking-wide text-white/40">Viewers méd.</p>
          </div>
          <div>
            <p className="text-sm font-bold text-white">{s.stats.horasMes}</p>
            <p className="text-[10px] uppercase tracking-wide text-white/40">No ar/mês</p>
          </div>
        </div>
        <p className="mt-4 text-xs text-white/40">
          Dupla clássica: <span className="text-white/70">{s.duplas.join(" · ")}</span>
        </p>
      </div>
    </div>
  );
}
