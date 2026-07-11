import { cacaAoBonus } from "@/lib/data";

const brl = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

export function bonusStats() {
  const bs = cacaAoBonus.bonuses;
  const abertos = bs.filter((b) => b.aberto);
  const custoTotal = bs.reduce((acc, b) => acc + b.custo, 0);
  const retornoTotal = abertos.reduce((acc, b) => acc + (b.retorno ?? 0), 0);
  const melhor = abertos.reduce(
    (acc, b) => {
      const multi = (b.retorno ?? 0) / b.custo;
      return multi > acc.multi ? { multi, slot: b.slot } : acc;
    },
    { multi: 0, slot: "—" }
  );
  return { total: bs.length, abertos: abertos.length, custoTotal, retornoTotal, melhor };
}

export default function BonusTracker({ compacto = false }: { compacto?: boolean }) {
  const { total, abertos, custoTotal, retornoTotal, melhor } = bonusStats();
  const lista = compacto ? cacaAoBonus.bonuses.slice(0, 6) : cacaAoBonus.bonuses;

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-panel">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-panel-2 px-5 py-4">
        <div>
          <p className="text-sm font-bold text-white">{cacaAoBonus.titulo}</p>
          <p className="text-xs text-white/45">
            {abertos}/{total} bônus abertos · meta de {cacaAoBonus.meta} compras
          </p>
        </div>
        <span className="flex items-center gap-1.5 rounded-full bg-live/15 px-3 py-1 text-xs font-bold text-live">
          <span className="dot-live h-1.5 w-1.5 rounded-full bg-live" />
          {cacaAoBonus.status === "abrindo" ? "ABRINDO AGORA" : cacaAoBonus.status.toUpperCase()}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-px bg-line sm:grid-cols-4">
        {[
          ["Investido", brl(custoTotal)],
          ["Retorno parcial", brl(retornoTotal)],
          ["Melhor bônus", `${melhor.multi.toFixed(0)}x`],
          ["Slot destaque", melhor.slot],
        ].map(([l, v]) => (
          <div key={l} className="bg-panel px-4 py-3">
            <p className="text-[10px] uppercase tracking-wide text-white/40">{l}</p>
            <p className="text-display mt-0.5 truncate text-lg font-bold text-white">{v}</p>
          </div>
        ))}
      </div>

      <ul className="divide-y divide-line">
        {lista.map((b) => {
          const multi = b.aberto ? (b.retorno ?? 0) / b.custo : null;
          return (
            <li key={b.id} className="flex items-center gap-4 px-5 py-3">
              <span className="w-6 shrink-0 text-xs font-bold text-white/30">#{b.id}</span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-white">{b.slot}</p>
                <p className="text-xs text-white/40">{b.provedor}</p>
              </div>
              <span className="hidden text-xs text-white/50 sm:block">{brl(b.custo)}</span>
              {b.aberto ? (
                <span
                  className={`w-20 shrink-0 text-right text-sm font-bold tabular-nums ${
                    (multi ?? 0) >= 1 ? "text-lime" : "text-live"
                  }`}
                >
                  {multi!.toFixed(1)}x
                </span>
              ) : (
                <span className="w-20 shrink-0 text-right text-xs font-bold text-white/30">
                  NA FILA
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
