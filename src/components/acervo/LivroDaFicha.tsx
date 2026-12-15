"use client";

import { useRef, type CSSProperties } from "react";
import { Livro3D, type CorLivro } from "@/components/livros";

const POSE = { rx: 1, ry: -30 };
const INCLINACAO = { x: 34, y: 52 };
const ESPESSURA = "18cqw";
const PERSPECTIVA = { "--perspectiva": "700cqw" } as CSSProperties;

export function LivroDaFicha({ cor }: { cor: CorLivro }) {
  const area = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={area}
      className="relative -m-4 flex items-center justify-center p-4 sm:-m-12 sm:p-12"
    >
      <span aria-hidden="true" className="aspect-square w-[70%] rounded-full bg-[#e6e2db] sm:w-full" />
      <Livro3D
        cor={cor}
        area={area}
        reagirAoToque={false}
        repouso={POSE}
        inclinacao={INCLINACAO}
        espessura={ESPESSURA}
        tamanhoSigla="11cqw"
        style={PERSPECTIVA}
        className="absolute w-[44%] -translate-x-[5.5%] sm:w-[61%]"
      />
    </div>
  );
}
