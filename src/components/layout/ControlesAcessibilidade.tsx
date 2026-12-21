"use client";

import { useSyncExternalStore } from "react";
import { cn } from "@/components/ui";
import { CHAVE_CONTRASTE, CHAVE_ZOOM } from "./preferencias";

const ZOOMS = [0.85, 0.925, 1, 1.15, 1.3];

function guardar(chave: string, valor: string) {
  try {
    localStorage.setItem(chave, valor);
  } catch {}
}

function IconeContraste() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={1.2}>
      <circle cx="8" cy="8" r="6.4" />
      <path d="M8 1.6a6.4 6.4 0 0 1 0 12.8Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

function IconeZoom({ mais }: { mais: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 22 16" width={22} height={16} fill="none" stroke="currentColor" strokeWidth={1.2}>
      <circle cx="6.6" cy="6.6" r="5" />
      <path d="M10.2 10.2 14 14M15 6.6h6" />
      {mais && <path d="M18 3.6v6" />}
    </svg>
  );
}

const botao =
  "flex h-[23px] min-w-[23px] items-center justify-center rounded-[6px] px-0.5 text-cinza transition-[background-color,color] duration-300 ease-out hover:bg-[#dedbd5] hover:text-tinta disabled:pointer-events-none disabled:opacity-35";

const EVENTO = "bpbl:preferencias";

function assinar(avisar: () => void) {
  window.addEventListener(EVENTO, avisar);
  return () => window.removeEventListener(EVENTO, avisar);
}

const lerContraste = () => document.documentElement.dataset.contraste === "alto";
const lerZoom = () => parseFloat(document.documentElement.style.getPropertyValue("--escala-texto")) || 1;

type ControlesAcessibilidadeProps = {
  className?: string;
  vertical?: boolean;
};

export function ControlesAcessibilidade({ className, vertical = false }: ControlesAcessibilidadeProps) {
  const contraste = useSyncExternalStore(assinar, lerContraste, () => false);
  const zoom = useSyncExternalStore(assinar, lerZoom, () => 1);

  const alternarContraste = () => {
    const ligado = !contraste;
    if (ligado) document.documentElement.dataset.contraste = "alto";
    else delete document.documentElement.dataset.contraste;
    guardar(CHAVE_CONTRASTE, ligado ? "alto" : "normal");
    window.dispatchEvent(new Event(EVENTO));
  };

  const mudarZoom = (passo: number) => {
    const atual = ZOOMS.indexOf(zoom);
    const novo = ZOOMS[Math.min(ZOOMS.length - 1, Math.max(0, (atual === -1 ? 1 : atual) + passo))];
    document.documentElement.style.setProperty("--escala-texto", String(novo));
    guardar(CHAVE_ZOOM, String(novo));
    window.dispatchEvent(new Event(EVENTO));
  };

  return (
    <div className={cn("flex items-center", vertical ? "flex-col gap-[9px]" : "gap-3", className)}>
      <button
        type="button"
        onClick={alternarContraste}
        aria-pressed={contraste}
        aria-label="Alto contraste"
        title="Alto contraste"
        className={botao}
      >
        <IconeContraste />
      </button>
      <div className={cn("flex items-center", vertical ? "flex-col gap-[9px]" : "gap-1")}>
        <button
          type="button"
          onClick={() => mudarZoom(-1)}
          disabled={zoom <= ZOOMS[0]}
          aria-label="Diminuir o tamanho do texto"
          title="Diminuir"
          className={botao}
        >
          <IconeZoom mais={false} />
        </button>
        <button
          type="button"
          onClick={() => mudarZoom(1)}
          disabled={zoom >= ZOOMS[ZOOMS.length - 1]}
          aria-label="Aumentar o tamanho do texto"
          title="Aumentar"
          className={botao}
        >
          <IconeZoom mais />
        </button>
      </div>
    </div>
  );
}
