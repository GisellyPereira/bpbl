import type { CSSProperties } from "react";
import { ETIQUETAS, type Etiqueta } from "./etiquetas";
import { FACHADA_VIEWBOX } from "./fachada-svg";

const [VX, VY, VW, VH] = FACHADA_VIEWBOX;

const DESLOCAMENTO = { inicio: "0%", centro: "-50%", fim: "-100%", topo: "0%", base: "-100%" };
const ALINHAMENTO_TEXTO = { inicio: "left", centro: "center", fim: "right" } as const;

function posicao([x, y]: [number, number]): CSSProperties {
  return {
    left: `${((x - VX) / VW) * 100}%`,
    top: `${((y - VY) / VH) * 100}%`,
  };
}

function caixa(etiqueta: Etiqueta): CSSProperties {
  const { alinhar, larguraMax } = etiqueta;
  return {
    ...posicao(etiqueta.ancora),
    transform: `translate(${DESLOCAMENTO[alinhar.x]}, ${DESLOCAMENTO[alinhar.y]})`,
    textAlign: ALINHAMENTO_TEXTO[alinhar.x],
    width: "max-content",
    maxWidth: larguraMax ? `${larguraMax}%` : undefined,
    whiteSpace: larguraMax ? undefined : "nowrap",
  };
}

const ordem = (i: number) => ({ "--i": i }) as CSSProperties;

export function Etiquetas() {
  return (
    <div className="pointer-events-none absolute inset-0 hidden min-[620px]:block" aria-hidden="true">
      <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox={FACHADA_VIEWBOX.join(" ")}>
        {ETIQUETAS.map((etiqueta, i) => (
          <path
            key={etiqueta.texto}
            className="f-t f-chamada"
            style={ordem(i)}
            d={`M${etiqueta.ponto.join(" ")}L${etiqueta.ancora.join(" ")}`}
            pathLength={1}
            stroke="var(--color-vinho)"
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
            fill="none"
          />
        ))}
      </svg>

      {ETIQUETAS.map((etiqueta, i) => (
        <div key={etiqueta.texto} className="f-legenda" style={ordem(i)}>
          <span
            className="absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-vinho ring-2 ring-papel"
            style={posicao(etiqueta.ponto)}
          />
          <span
            className="absolute bg-papel px-[0.45em] py-[0.1em] font-legenda text-[clamp(0.75rem,1.15cqw,0.875rem)] italic leading-snug text-balance text-tinta"
            style={caixa(etiqueta)}
          >
            {etiqueta.texto}
          </span>
        </div>
      ))}
    </div>
  );
}

export function EtiquetasAcessiveis() {
  return (
    <ul className="sr-only">
      {ETIQUETAS.map(({ texto }) => (
        <li key={texto}>{texto}</li>
      ))}
    </ul>
  );
}
