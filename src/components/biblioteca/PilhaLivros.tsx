"use client";

import { useRef, useState } from "react";
import { cn } from "@/components/ui";
import { Livro3D, type CorLivro } from "@/components/livros";

type Lugar = "frente" | "esquerda" | "direita";

type CorPilha = Extract<CorLivro, "vinho" | "azul" | "amarelo">;

type Posicao = { left: number; top: number; rotate: number };

const LUGARES: Record<Lugar, Posicao & { camada: number; sombra: string }> = {
  esquerda: {
    left: 0,
    top: 0.07,
    rotate: 0,
    camada: 1,
    sombra: "-2.99cqw 3.59cqw 7.47cqw 0 rgb(108 96 76 / 0.8)",
  },
  direita: {
    left: 35.33,
    top: 2.34,
    rotate: 4.95,
    camada: 2,
    sombra: "-5.03cqw 6.03cqw 12.56cqw 0 rgb(108 96 76 / 0.8)",
  },
  frente: {
    left: 17.79,
    top: 6.49,
    rotate: 0,
    camada: 3,
    sombra: "-5.03cqw 6.03cqw 7.54cqw 0 rgb(108 96 76 / 0.5)",
  },
};

const SAIDA: Record<Exclude<Lugar, "frente">, Posicao> = {
  esquerda: { left: -9, top: 2, rotate: -5 },
  direita: { left: 46, top: 3, rotate: 10 },
};

const RECUO: Record<Exclude<Lugar, "frente">, Posicao> = {
  esquerda: { left: 10, top: 5, rotate: -1.5 },
  direita: { left: 27, top: 6, rotate: 3.5 },
};

const NOMES: Record<CorPilha, string> = {
  vinho: "vermelho",
  azul: "azul",
  amarelo: "amarelo",
};

const DURACAO = 820;
const TROCA_DE_CAMADA = 0.42;

const estilo = ({ left, top, rotate }: Posicao) => ({
  left: `${left}%`,
  top: `${top}%`,
  rotate: `${rotate}deg`,
});

export function PilhaLivros() {
  const [lugares, setLugares] = useState<Record<CorPilha, Lugar>>({
    amarelo: "esquerda",
    azul: "direita",
    vinho: "frente",
  });
  const animando = useRef(false);
  const botoes = useRef(new Map<CorPilha, HTMLButtonElement>());

  const trazerParaFrente = (cor: CorPilha) => {
    const origem = lugares[cor];
    if (animando.current || origem === "frente") return;

    const corDaFrente = (Object.keys(lugares) as CorPilha[]).find((c) => lugares[c] === "frente")!;
    setLugares({ ...lugares, [cor]: "frente", [corDaFrente]: origem });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    animando.current = true;
    const opcoes = { duration: DURACAO, easing: "linear" };
    const caminho = (de: Posicao, meio: Posicao, para: Posicao) => [
      { ...estilo(de), easing: "cubic-bezier(0.33, 0, 0.2, 1)" },
      { ...estilo(meio), offset: TROCA_DE_CAMADA, easing: "cubic-bezier(0.3, 0, 0.15, 1)" },
      { ...estilo(para) },
    ];
    const camadas = (de: number, para: number) => [
      { zIndex: de },
      { zIndex: de, offset: TROCA_DE_CAMADA },
      { zIndex: para, offset: TROCA_DE_CAMADA },
      { zIndex: para },
    ];

    const escolhido = botoes.current.get(cor);
    escolhido?.animate(caminho(LUGARES[origem], SAIDA[origem], LUGARES.frente), opcoes);
    escolhido?.animate(camadas(LUGARES[origem].camada, LUGARES.frente.camada), opcoes);

    const anterior = botoes.current.get(corDaFrente);
    anterior?.animate(caminho(LUGARES.frente, RECUO[origem], LUGARES[origem]), opcoes);
    anterior?.animate(camadas(LUGARES.frente.camada, LUGARES[origem].camada), opcoes);

    window.setTimeout(() => (animando.current = false), DURACAO);
  };

  return (
    <div className="relative aspect-[506/534] w-full">
      {(Object.keys(lugares) as CorPilha[]).map((cor) => {
        const lugar = LUGARES[lugares[cor]];
        const naFrente = lugares[cor] === "frente";
        return (
          <button
            key={cor}
            type="button"
            ref={(el) => {
              if (el) botoes.current.set(cor, el);
              else botoes.current.delete(cor);
            }}
            onClick={() => trazerParaFrente(cor)}
            aria-label={
              naFrente
                ? `Livro ${NOMES[cor]}, na frente da pilha`
                : `Trazer o livro ${NOMES[cor]} para a frente`
            }
            aria-pressed={naFrente}
            className={cn(
              "absolute block w-[60.57%] text-left focus-visible:outline-offset-8",
              naFrente ? "cursor-default" : "cursor-pointer",
            )}
            style={{ ...estilo(lugar), zIndex: lugar.camada }}
          >
            <Livro3D cor={cor} sombra={lugar.sombra} />
          </button>
        );
      })}
    </div>
  );
}
