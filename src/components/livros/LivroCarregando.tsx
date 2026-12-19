import type { CSSProperties } from "react";
import { cn } from "@/components/ui";
import { CapaLivro, CORES_LIVRO, type CorLivro } from "./CapaLivro";
import "./livro-carregando.css";

const FOLHAS = [86, 84, 81, 62, 42, 24, 9, -9, -24, -42, -62, -81, -84, -86];
const ABERTURA_DAS_CAPAS = 88;
const ESPESSURA = 0.045;

type LivroCarregandoProps = {
  cor?: CorLivro;
  rotulo?: string;
  className?: string;
};

export function LivroCarregando({
  cor = "vinho",
  rotulo = "Abrindo a obra",
  className,
}: LivroCarregandoProps) {
  const c = CORES_LIVRO[cor];
  const folha = (angulo: number, camada: number) =>
    ({
      "--angulo": `${angulo}deg`,
      "--camada": `${camada * ESPESSURA}em`,
      "--sombra": 1 - Math.abs(angulo) / ABERTURA_DAS_CAPAS,
      "--atraso": (1 - Math.abs(angulo) / ABERTURA_DAS_CAPAS) * 0.6,
      "--atraso-fecho": ((angulo + ABERTURA_DAS_CAPAS) / (2 * ABERTURA_DAS_CAPAS)) * 0.6,
    }) as CSSProperties;

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn("flex flex-col items-center gap-6", className)}
    >
      <div aria-hidden="true" className="livro-carregando">
        <div className="livro-carregando-giro">
          <div
            className="livro-carregando-corpo"
            style={
              {
                "--capa": c.capa,
                "--lombada": c.lombada,
                "--espessura": `${(FOLHAS.length + 1) * ESPESSURA}em`,
              } as CSSProperties
            }
          >
            <span className="livro-carregando-lombada" />
            <span
              className="livro-carregando-folha livro-carregando-contracapa"
              style={folha(ABERTURA_DAS_CAPAS, 0)}
            >
              <span className="livro-carregando-face livro-carregando-capa-cor" />
              <span className="livro-carregando-face livro-carregando-verso" />
            </span>
            {FOLHAS.map((angulo, indice) => (
              <span
                key={angulo}
                className="livro-carregando-folha"
                style={folha(angulo, indice + 1)}
              >
                <span className="livro-carregando-face livro-carregando-papel" />
              </span>
            ))}
            <span
              className="livro-carregando-folha livro-carregando-capa"
              style={folha(-ABERTURA_DAS_CAPAS, FOLHAS.length + 1)}
            >
              <CapaLivro
                cor={cor}
                className="livro-carregando-face"
                tamanhoSigla={c.sigla}
              />
              <span className="livro-carregando-face livro-carregando-verso" />
            </span>
          </div>
        </div>
        <span className="livro-carregando-chao" />
      </div>
      <p className="font-texto text-sm font-extralight tracking-[0.04em] text-cinza italic sm:text-[0.9375rem]">
        {rotulo}
        <span aria-hidden="true" className="livro-carregando-reticencias">
          <span>.</span>
          <span>.</span>
          <span>.</span>
        </span>
      </p>
    </div>
  );
}
