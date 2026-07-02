import type { Programa } from "@/lib/data";

export default function ProgramaCard({ p }: { p: Programa }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-line bg-panel p-6 transition hover:border-lime/40">
      <div className={`pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b ${p.cor}`} />
      <div className="relative">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-display text-2xl font-bold text-white">{p.nome}</h3>
          {p.noPiloto ? (
            <span className="rounded-full bg-lime/15 px-2.5 py-1 text-[10px] font-bold text-lime">NO AR</span>
          ) : (
            <span className="rounded-full border border-line px-2.5 py-1 text-[10px] font-bold text-white/50">
              PÓS-PILOTO
            </span>
          )}
        </div>
        <p className="mt-1 text-sm font-bold text-lime">{p.quando}</p>
        <p className="mt-3 text-sm leading-relaxed text-white/60">{p.descricao}</p>
        <div className="mt-4 space-y-1.5 border-t border-line pt-4 text-xs text-white/50">
          <p>
            <span className="font-bold text-white/70">Formato:</span> {p.formato}
          </p>
          <p>
            <span className="font-bold text-white/70">Retenção:</span> {p.mecanica}
          </p>
          <p>
            <span className="font-bold text-white/70">Mesa:</span> {p.elenco.join(" · ")}
          </p>
        </div>
      </div>
    </div>
  );
}
