"use client";

import { useState } from "react";

export default function BolaoWidget() {
  const [palpite, setPalpite] = useState("");
  const [enviado, setEnviado] = useState<string | null>(null);

  return (
    <div className="rounded-2xl border border-coin/30 bg-gradient-to-br from-coin/10 to-panel p-6">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-coin">Bolão do chat</p>
      <h3 className="text-display mt-2 text-xl font-bold text-white">
        Quanto vai render a abertura total?
      </h3>
      <p className="mt-2 text-sm text-white/55">
        Dê seu palpite no valor final do Caça ao Bônus. Quem chegar mais perto multiplica
        seus Crew Coins. Palpites fecham quando a abertura começa.
      </p>
      {enviado ? (
        <div className="mt-5 rounded-xl bg-panel-2 p-4 text-center">
          <p className="text-sm text-white/60">Palpite registrado (demonstração):</p>
          <p className="text-display mt-1 text-2xl font-bold text-coin">{enviado}</p>
          <p className="mt-2 text-xs text-white/40">
            No produto final, o palpite é vinculado à sua conta de Membro.
          </p>
        </div>
      ) : (
        <form
          className="mt-5 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            const v = Number(palpite.replace(/\D/g, ""));
            if (v > 0)
              setEnviado(
                v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 })
              );
          }}
        >
          <input
            value={palpite}
            onChange={(e) => setPalpite(e.target.value)}
            inputMode="numeric"
            placeholder="R$ 0"
            className="w-full rounded-xl border border-line bg-panel-2 px-4 py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-coin/60"
          />
          <button
            type="submit"
            className="shrink-0 rounded-xl bg-coin px-5 py-3 text-sm font-bold text-bg transition hover:brightness-110"
          >
            Palpitar
          </button>
        </form>
      )}
      <p className="mt-3 text-[10px] text-white/35">
        Bolão recreativo da comunidade, sem valor em dinheiro. 18+.
      </p>
    </div>
  );
}
