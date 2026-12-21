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
    <svg aria-hidden="true" viewBox="0 0 12 12" width={12} height={12} fill="none">
      <circle cx="6" cy="6" r="5.64" stroke="currentColor" strokeWidth={0.72} />
      <path
        d="M6 1.42C6 1.3 6.1 1.2 6.22 1.2C8.75 1.2 10.8 3.25 10.8 5.78V6.22C10.8 8.75 8.75 10.8 6.22 10.8C6.1 10.8 6 10.7 6 10.58V1.42Z"
        fill="currentColor"
      />
    </svg>
  );
}

function IconeZoom({ mais }: { mais: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 15.75 15.75" width={15.75} height={15.75} fill="none" stroke="currentColor">
      <circle cx="7.21875" cy="7.21875" r="4.59375" strokeWidth={0.7} />
      <path d="M13.125 13.125 10.5 10.5" strokeWidth={0.7} strokeLinecap="round" />
      <path d="M5.3 7.287h3.8" strokeWidth={0.47} strokeLinecap="round" />
      {mais && <path d="M7.2 5.387v3.8" strokeWidth={0.47} strokeLinecap="round" />}
    </svg>
  );
}

const botao =
  "flex h-[23px] min-w-[23px] items-center justify-center rounded-[6px] px-0.5 text-[#7d746f] transition-[background-color,color] duration-300 ease-out hover:bg-[#dedbd5] hover:text-tinta disabled:pointer-events-none disabled:opacity-35";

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
  ampliarNoCelular?: boolean;
};

export function ControlesAcessibilidade({
  className,
  vertical = false,
  ampliarNoCelular = false,
}: ControlesAcessibilidadeProps) {
  const contraste = useSyncExternalStore(assinar, lerContraste, () => false);
  const zoom = useSyncExternalStore(assinar, lerZoom, () => 1);

  const alternarContraste = () => {
    const ligado = !contraste;
    if (ligado) document.documentElement.dataset.contraste = "alto";
    else delete document.documentElement.dataset.contraste;
    guardar(CHAVE_CONTRASTE, ligado ? "alto" : "normal");
    window.dispatchEvent(new Event(EVENTO));
  };

  const estiloBotao = cn(botao, ampliarNoCelular && "max-lg:size-10 max-lg:rounded-[8px] max-lg:[&_svg]:scale-[1.5]");
  const espaco = vertical ? cn("flex-col gap-[9px]", ampliarNoCelular && "max-lg:gap-1") : "gap-3";

  const mudarZoom = (passo: number) => {
    const atual = ZOOMS.indexOf(zoom);
    const novo = ZOOMS[Math.min(ZOOMS.length - 1, Math.max(0, (atual === -1 ? 1 : atual) + passo))];
    document.documentElement.style.setProperty("--escala-texto", String(novo));
    guardar(CHAVE_ZOOM, String(novo));
    window.dispatchEvent(new Event(EVENTO));
  };

  return (
    <div className={cn("flex items-center", espaco, className)}>
      <button
        type="button"
        onClick={alternarContraste}
        aria-pressed={contraste}
        aria-label="Alto contraste"
        title="Alto contraste"
        className={estiloBotao}
      >
        <IconeContraste />
      </button>
      <div className={cn("flex items-center", espaco)}>
        <button
          type="button"
          onClick={() => mudarZoom(-1)}
          disabled={zoom <= ZOOMS[0]}
          aria-label="Diminuir o tamanho do texto"
          title="Diminuir"
          className={estiloBotao}
        >
          <IconeZoom mais={false} />
        </button>
        <button
          type="button"
          onClick={() => mudarZoom(1)}
          disabled={zoom >= ZOOMS[ZOOMS.length - 1]}
          aria-label="Aumentar o tamanho do texto"
          title="Aumentar"
          className={estiloBotao}
        >
          <IconeZoom mais />
        </button>
      </div>
    </div>
  );
}
