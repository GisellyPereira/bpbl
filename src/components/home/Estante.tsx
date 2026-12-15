import type { CSSProperties } from "react";
import { CORES_LIVRO, ESTANTES } from "@/conteudo/estantes";

const ALTURA_PRATELEIRA = 103;
const INICIO = 0.35;

type EstanteProps = {
  lado: "esquerda" | "direita";
};

export function Estante({ lado }: EstanteProps) {
  const prateleiras = ESTANTES[lado];

  return (
    <div aria-hidden="true" className="relative h-[520px] w-[260px]">
      {prateleiras.map((livros, linha) => {
        const base = 96 + linha * ALTURA_PRATELEIRA;
        const atrasoLinha = INICIO + linha * 0.18;
        return (
          <div key={linha}>
            {livros.map(([x, largura, altura, cor, inclinacao = 0], coluna) => {
              const ordem = lado === "esquerda" ? livros.length - 1 - coluna : coluna;
              return (
                <span
                  key={coluna}
                  className="livro-estante absolute origin-bottom"
                  style={
                    {
                      left: x,
                      top: base - altura,
                      width: largura,
                      height: altura,
                      backgroundColor: CORES_LIVRO[cor],
                      rotate: `${inclinacao}deg`,
                      "--atraso": `${atrasoLinha + 0.12 + ordem * 0.045}s`,
                    } as CSSProperties
                  }
                />
              );
            })}
            <span
              className={`prateleira absolute left-0 h-[7px] w-[260px] bg-linha shadow-prateleira ${lado === "esquerda" ? "origin-left" : "origin-right"}`}
              style={{ top: base, "--atraso": `${atrasoLinha}s` } as CSSProperties}
            />
          </div>
        );
      })}
    </div>
  );
}
