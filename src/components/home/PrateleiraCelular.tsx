import type { CSSProperties } from "react";
import { Rotulo } from "@/components/ui";
import { CORES_LIVRO, PRATELEIRA_CELULAR, type LivroPrateleira } from "@/conteudo/estantes";

const INICIO = 0.35;

function ocultarPorDistancia(distancia: number) {
  if (distancia > 6) return "max-[365px]:hidden";
  if (distancia > 4) return "max-[300px]:hidden";
  if (distancia > 2) return "max-[250px]:hidden";
  return "";
}

function Livro({ livro, distancia }: { livro: LivroPrateleira; distancia: number }) {
  const [largura, altura, cor] = livro;
  return (
    <span
      className={`livro-estante block shrink-0 ${ocultarPorDistancia(distancia)}`}
      style={
        {
          width: largura,
          height: altura,
          backgroundColor: CORES_LIVRO[cor],
          "--atraso": `${INICIO + 0.12 + distancia * 0.05}s`,
        } as CSSProperties
      }
    />
  );
}

export function PrateleiraCelular() {
  const { esquerda, pilha, direita } = PRATELEIRA_CELULAR;

  return (
    <div aria-hidden="true" className="mx-auto mb-8 w-full max-w-[420px] px-4 min-[360px]:px-6 md:hidden">
      <div className="flex h-14 items-end justify-center gap-[1.5px]">
        {esquerda.map((livro, indice) => (
          <Livro key={`e${indice}`} livro={livro} distancia={esquerda.length - indice} />
        ))}
        <span className="mx-1.5 flex shrink-0 flex-col items-center">
          {pilha.map(([largura, altura, cor, deslocamento], indice) => (
            <span
              key={indice}
              className="livro-estante flex items-center justify-center"
              style={
                {
                  width: largura,
                  height: altura,
                  marginLeft: deslocamento,
                  backgroundColor: CORES_LIVRO[cor],
                  "--atraso": `${INICIO + 0.12 + (pilha.length - indice) * 0.08}s`,
                } as CSSProperties
              }
            >
              {indice === 1 && (
                <Rotulo as="span" tracos="nenhum" tom="herdar" className="leading-none text-papel">
                  Desde 1831
                </Rotulo>
              )}
            </span>
          ))}
        </span>
        {direita.map((livro, indice) => (
          <Livro key={`d${indice}`} livro={livro} distancia={indice + 1} />
        ))}
      </div>
      <span
        className="prateleira block h-1.5 w-full origin-center bg-linha shadow-prateleira"
        style={{ "--atraso": `${INICIO}s` } as CSSProperties}
      />
    </div>
  );
}
