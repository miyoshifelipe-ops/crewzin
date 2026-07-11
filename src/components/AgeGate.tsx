"use client";

import { useEffect, useState } from "react";

export default function AgeGate() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("crewzim-18plus")) setVisivel(true);
  }, []);

  if (!visivel) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl border border-line bg-panel p-8 text-center">
        <p className="text-display text-3xl font-bold text-white">
          CREW<span className="text-lime">ZIM</span>
        </p>
        <div className="mx-auto mt-5 flex h-16 w-16 items-center justify-center rounded-full border-2 border-lime text-xl font-bold text-lime">
          18+
        </div>
        <h2 className="mt-5 text-lg font-bold text-white">Conteúdo para maiores de 18 anos</h2>
        <p className="mt-2 text-sm leading-relaxed text-white/60">
          Este site contém conteúdo relacionado a apostas. Apostas são entretenimento para
          adultos e envolvem risco — jogue com responsabilidade.
        </p>
        <div className="mt-6 grid gap-3">
          <button
            onClick={() => {
              localStorage.setItem("crewzim-18plus", "1");
              setVisivel(false);
            }}
            className="rounded-full bg-lime px-6 py-3 text-sm font-bold text-bg transition hover:brightness-110"
          >
            Tenho 18 anos ou mais
          </button>
          <a
            href="https://www.gov.br/fazenda/pt-br/composicao/orgaos/secretaria-de-premios-e-apostas"
            className="rounded-full border border-line px-6 py-3 text-sm font-medium text-white/70 transition hover:bg-white/5"
          >
            Sou menor de idade — sair
          </a>
        </div>
      </div>
    </div>
  );
}
