"use client";

import { useRef, useState, type PointerEvent } from "react";
import { cn, Rotulo, Texto } from "@/components/ui";

export type QuadroDoCarrossel = {
  rotulo: string;
  itens: readonly string[];
  primeiro: number;
};

const DISTANCIA_DO_GESTO = 40;

export function CarrosselListas({ quadros, className }: { quadros: QuadroDoCarrossel[]; className?: string }) {
  const [atual, setAtual] = useState(0);
  const inicioDoGesto = useRef<number | null>(null);

  const ir = (indice: number) => setAtual((indice + quadros.length) % quadros.length);

  const aoSoltar = (evento: PointerEvent<HTMLDivElement>) => {
    if (inicioDoGesto.current === null) return;
    const distancia = evento.clientX - inicioDoGesto.current;
    inicioDoGesto.current = null;
    if (Math.abs(distancia) > DISTANCIA_DO_GESTO) ir(atual + (distancia < 0 ? 1 : -1));
  };

  return (
    <div
      role="region"
      aria-roledescription="carrossel"
      aria-label="Projetos e autores da Biblioteca Infantil"
      className={cn("flex flex-col", className)}
    >
      <div
        className="grid touch-pan-y overflow-hidden select-none"
        onPointerDown={(evento) => (inicioDoGesto.current = evento.clientX)}
        onPointerUp={aoSoltar}
        onPointerCancel={() => (inicioDoGesto.current = null)}
      >
        {quadros.map((quadro, indice) => (
          <div
            key={indice}
            role="group"
            aria-roledescription="quadro"
            aria-label={`${indice + 1} de ${quadros.length}: ${quadro.rotulo}`}
            aria-hidden={indice !== atual}
            inert={indice !== atual}
            className={cn(
              "[grid-area:1/1] transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
              indice === atual ? "opacity-100" : "opacity-0",
              indice < atual && "-translate-x-6",
              indice > atual && "translate-x-6",
            )}
          >
            <Rotulo tracos="nenhum">{quadro.rotulo}</Rotulo>
            <ol className="mt-3.5">
              {quadro.itens.map((item, posicao) => (
                <li
                  key={item}
                  className="flex items-baseline gap-3 border-t border-tinta/8 py-[9px] sm:gap-3.5 sm:py-[11px]"
                >
                  <Rotulo as="span" tracos="nenhum" tom="cinza" className="w-6 shrink-0">
                    {String(quadro.primeiro + posicao).padStart(2, "0")}
                  </Rotulo>
                  <Texto tamanho="medio" tom="tinta" className="italic">
                    {item}
                  </Texto>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>

      <div className="mt-4 flex justify-center">
        {quadros.map((quadro, indice) => (
          <button
            key={indice}
            type="button"
            onClick={() => ir(indice)}
            aria-label={`Mostrar ${quadro.rotulo.toLowerCase()} (${indice + 1} de ${quadros.length})`}
            aria-current={indice === atual}
            className="group flex size-7 items-center justify-center"
          >
            <span
              className={cn(
                "size-1.5 rounded-full transition-[background-color,scale] duration-300",
                indice === atual ? "scale-125 bg-tinta" : "bg-tinta/25 group-hover:bg-tinta/50",
              )}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
