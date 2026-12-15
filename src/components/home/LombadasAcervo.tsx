"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { Rotulo, cn } from "@/components/ui";
import { OBRA_ABERTA_INICIAL, OBRAS_EM_DESTAQUE } from "@/conteudo/acervo";

const ESCALA = 1.12;
const ALTURA_ABERTA = Math.round(290 * ESCALA);

export function LombadasAcervo() {
  const [aberta, setAberta] = useState(OBRA_ABERTA_INICIAL);

  return (
    <ul className="flex items-end gap-1" style={{ height: ALTURA_ABERTA }}>
      {OBRAS_EM_DESTAQUE.map((obra, i) => {
        const estaAberta = i === aberta;
        const larguraAberta = Math.round(obra.larguraAberta * ESCALA);
        const corTexto = obra.texto === "claro" ? "text-creme" : "text-tinta";

        return (
          <li
            key={obra.titulo}
            data-livro
            className={cn(
              "h-full content-end",
              i > 4 && "max-md:hidden",
            )}
            style={{ "--i": i } as CSSProperties}
          >
            <Link
              href={obra.href}
              onMouseEnter={() => setAberta(i)}
              onFocus={() => setAberta(i)}
              aria-label={`${obra.titulo}, ${obra.categoria}. Abrir no Acervo Digital`}
              className={cn(
                "relative block overflow-hidden rounded-t-[2px] transition-[width,height,box-shadow] duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-offset-2 motion-reduce:transition-none",
                corTexto,
                estaAberta
                  ? "shadow-[var(--shadow-capa),inset_7px_0_0_rgb(0_0_0/0.14)]"
                  : "shadow-[inset_0_10px_0_rgb(255_255_255/0.12)]",
              )}
              style={{
                backgroundColor: obra.cor,
                width: estaAberta
                  ? larguraAberta
                  : Math.round(obra.lombada.largura * ESCALA),
                height: estaAberta
                  ? ALTURA_ABERTA
                  : Math.round(obra.lombada.altura * ESCALA),
              }}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-[18px] left-1/2 -translate-x-1/2 font-titulo text-[15px] whitespace-nowrap transition-opacity ease-out [writing-mode:vertical-rl]",
                  estaAberta
                    ? "opacity-0 duration-200"
                    : "opacity-100 duration-500 delay-300",
                )}
              >
                {obra.titulo}
              </span>

              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-0 flex flex-col justify-between pt-7 pr-6 pb-8 pl-8 transition-opacity ease-out",
                  estaAberta
                    ? "opacity-100 duration-500 delay-300"
                    : "pointer-events-none opacity-0 duration-200",
                )}
                style={{ width: larguraAberta }}
              >
                <Rotulo as="span" tracos="nenhum" tom="herdar">
                  {obra.categoria}
                </Rotulo>
                <span className="w-44 font-titulo text-[28px] leading-[1.15]">
                  {obra.titulo}
                </span>
                <span className="font-texto text-[15px] whitespace-nowrap">
                  Abrir no Acervo →
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
