"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { Estante, LivroDaEstante } from "@/components/livros";
import { cn, Rotulo } from "@/components/ui";
import { OBRA_ABERTA_INICIAL, OBRAS_EM_DESTAQUE } from "@/conteudo/acervo";

const ESCALA = 1.12;
const ALTURA_ABERTA = Math.round(290 * ESCALA);
const VAO = 4;
const VISIVEIS_NO_CELULAR = 5;

const fechada = (obra: (typeof OBRAS_EM_DESTAQUE)[number]) => Math.round(obra.lombada.largura * ESCALA);
const aberta = (obra: (typeof OBRAS_EM_DESTAQUE)[number]) => Math.round(obra.larguraAberta * ESCALA);

function larguraDaEstante(quantidade: number) {
  const obras = OBRAS_EM_DESTAQUE.slice(0, quantidade);
  const fechadas = obras.reduce((total, obra) => total + fechada(obra), 0);
  const maiorAbertura = Math.max(...obras.map((obra) => aberta(obra) - fechada(obra)));
  return fechadas + maiorAbertura + VAO * (obras.length - 1);
}

const ESCALA_DA_ESTANTE = {
  "--largura-celular": larguraDaEstante(VISIVEIS_NO_CELULAR),
  "--largura": larguraDaEstante(OBRAS_EM_DESTAQUE.length),
} as CSSProperties;

export function LombadasAcervo() {
  const [abertaAgora, setAberta] = useState(OBRA_ABERTA_INICIAL);

  return (
    <Estante
      atraso={500}
      className="mx-auto w-max [font-size:min(1px,calc(100cqw/var(--largura-celular)))] md:[font-size:min(1px,calc(100cqw/var(--largura)))]"
      estilo={ESCALA_DA_ESTANTE}
      classeLista="gap-[4em]"
      estiloLista={{ height: `${ALTURA_ABERTA}em` }}
    >
      {OBRAS_EM_DESTAQUE.map((obra, i) => {
        const estaAberta = i === abertaAgora;
        const larguraAberta = aberta(obra);
        const corTexto = obra.texto === "claro" ? "text-creme" : "text-tinta";

        return (
          <LivroDaEstante
            key={obra.titulo}
            indice={i}
            className={cn("h-full content-end", i >= VISIVEIS_NO_CELULAR && "max-md:hidden")}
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
                width: `${estaAberta ? larguraAberta : fechada(obra)}em`,
                height: `${estaAberta ? ALTURA_ABERTA : Math.round(obra.lombada.altura * ESCALA)}em`,
              }}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-[1.2em] left-1/2 -translate-x-1/2 font-titulo text-[15em] whitespace-nowrap transition-opacity ease-out [writing-mode:vertical-rl]",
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
                  "absolute inset-0 flex flex-col justify-between pt-[28em] pr-[24em] pb-[32em] pl-[32em] transition-opacity ease-out",
                  estaAberta
                    ? "opacity-100 duration-500 delay-300"
                    : "pointer-events-none opacity-0 duration-200",
                )}
                style={{ width: `${larguraAberta}em` }}
              >
                <Rotulo as="span" tracos="nenhum" tom="herdar" className="text-[12em] sm:text-[12em]">
                  {obra.categoria}
                </Rotulo>
                <span className="w-[6.29em] font-titulo text-[28em] leading-[1.15]">
                  {obra.titulo}
                </span>
                <span className="font-texto text-[15em] whitespace-nowrap">
                  Abrir no Acervo →
                </span>
              </span>
            </Link>
          </LivroDaEstante>
        );
      })}
    </Estante>
  );
}
