"use client";

import { useEffect, useMemo, useState } from "react";
import { programas } from "@/lib/data";

function proximaOcorrencia(agora: Date) {
  let melhor: { data: Date; nome: string; quando: string } | null = null;
  for (const p of programas.filter((x) => x.noPiloto)) {
    for (const dia of p.dias) {
      const d = new Date(agora);
      const delta = (dia - agora.getDay() + 7) % 7;
      d.setDate(agora.getDate() + delta);
      d.setHours(p.hora, 0, 0, 0);
      if (d <= agora) d.setDate(d.getDate() + 7);
      if (!melhor || d < melhor.data) melhor = { data: d, nome: p.nome, quando: p.quando };
    }
  }
  return melhor!;
}

export default function Countdown() {
  const [agora, setAgora] = useState<Date | null>(null);

  useEffect(() => {
    setAgora(new Date());
    const t = setInterval(() => setAgora(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const prox = useMemo(() => (agora ? proximaOcorrencia(agora) : null), [agora]);

  if (!agora || !prox) {
    return (
      <div className="rounded-2xl border border-line bg-panel p-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/40">Próximo programa</p>
        <p className="text-display mt-2 text-2xl font-bold text-white/40">Carregando…</p>
      </div>
    );
  }

  const diff = Math.max(0, prox.data.getTime() - agora.getTime());
  const h = Math.floor(diff / 3_600_000);
  const m = Math.floor((diff % 3_600_000) / 60_000);
  const s = Math.floor((diff % 60_000) / 1000);
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="rounded-2xl border border-line bg-panel p-6">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/40">Próximo programa</p>
      <p className="text-display mt-2 text-2xl font-bold text-lime">{prox.nome}</p>
      <p className="text-sm text-white/50">{prox.quando}</p>
      <div className="mt-4 flex gap-3">
        {[
          [pad(h), "horas"],
          [pad(m), "min"],
          [pad(s), "seg"],
        ].map(([v, l]) => (
          <div key={l} className="rounded-xl bg-panel-2 px-4 py-3 text-center">
            <p className="text-display text-3xl font-bold tabular-nums text-white">{v}</p>
            <p className="text-[10px] uppercase tracking-wide text-white/40">{l}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
