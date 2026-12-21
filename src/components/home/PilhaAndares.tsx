"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Revelar } from "@/components/animacao";
import { Botao, Enfase, Rotulo, Subtitulo, Texto, Titulo, cn } from "@/components/ui";
import { ANDARES, FONTE_ANDARES } from "@/conteudo/andares";

const LARGURA_PILHA = 600;
const INICIAL = Math.max(
  0,
  ANDARES.findIndex((andar) => andar.piso === "Subsolo"),
);

export function PilhaAndares() {
  const [selecionado, setSelecionado] = useState(INICIAL);
  const [exibido, setExibido] = useState(INICIAL);
  const [saindo, setSaindo] = useState(false);
  const espera = useRef<ReturnType<typeof setTimeout>>(undefined);
  const andar = ANDARES[exibido];

  useEffect(() => () => clearTimeout(espera.current), []);

  const selecionar = (indice: number) => {
    if (indice === selecionado) return;
    setSelecionado(indice);
    setSaindo(true);
    clearTimeout(espera.current);
    espera.current = setTimeout(() => {
      setExibido(indice);
      setSaindo(false);
    }, 280);
  };

  return (
    <div className="mt-7 flex flex-col gap-14 sm:mt-12 lg:flex-row lg:items-center">
      <ul
        className="flex w-full max-w-[600px] shrink-0 flex-col gap-[3px] py-2.5"
        aria-label="Andares do prédio"
      >
        {ANDARES.map((item, i) => {
          const ativo = i === selecionado;
          return (
            <Revelar
              as="li"
              efeito="esquerda"
              atraso={i * 110}
              key={item.piso}
              className={cn(
                "relative w-full sm:ml-(--recuo) sm:w-(--largura)",
                ativo && "z-10",
              )}
              style={
                {
                  "--largura": `${(item.largura / LARGURA_PILHA) * 100}%`,
                  "--recuo": `${(item.recuo / LARGURA_PILHA) * 100}%`,
                } as CSSProperties
              }
            >
              <div className="relative">
                <button
                  type="button"
                  aria-pressed={ativo}
                  aria-controls="detalhe-andar"
                  onClick={() => selecionar(i)}
                  className={cn(
                    "andar relative flex min-h-[50px] sm:min-h-[62px] w-full flex-col items-start justify-center gap-0.5 rounded-[3px_8px_8px_3px] py-2 pr-11 pl-4 text-left min-[420px]:flex-row min-[420px]:items-center min-[420px]:justify-between min-[420px]:gap-4 sm:pr-14 sm:pl-[26px] lg:pr-[26px] shadow-[var(--shadow-andar),inset_0_-8px_0_rgb(0_0_0/0.14),inset_0_6px_0_rgb(255_255_255/0.14)]",
                    item.texto === "claro" ? "text-creme" : "text-tinta",
                  )}
                  data-ativo={ativo || undefined}
                  style={{ backgroundColor: item.cor }}
                >
                  <Rotulo as="span" tracos="nenhum" tom="herdar">
                    {item.piso}
                  </Rotulo>
                  <span className="font-titulo text-base min-[420px]:text-right sm:text-xl">
                    {item.nome}
                  </span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    className={cn(
                      "absolute top-1/2 right-4 size-4 -translate-y-1/2 opacity-80 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:right-[22px] lg:hidden",
                      ativo && "rotate-180",
                    )}
                  >
                    <path d="M3.5 6 8 10.5 12.5 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                {item.nome === "Pesquisa" && (
                  <Image
                    src="/icones/fita-marcador.svg"
                    alt=""
                    width={14}
                    height={30}
                    className="absolute top-full right-[19px] hidden sm:block"
                  />
                )}
              </div>
              <div
                className={cn(
                  "grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden",
                  ativo ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                )}
              >
                <div className="overflow-hidden">
                  <div
                    className={cn(
                      "flex flex-col gap-2 px-1 pt-4 pb-5 transition-opacity duration-500",
                      ativo ? "opacity-100 delay-150" : "opacity-0",
                    )}
                  >
                    {item.descricao && <Subtitulo>{item.descricao}</Subtitulo>}
                    <Texto tom="cinza" className="text-sm italic">
                      {FONTE_ANDARES}
                    </Texto>
                  </div>
                </div>
              </div>
            </Revelar>
          );
        })}
        <li className="pt-5 lg:hidden">
          <Botao href="/servicos" variante="contorno">
            Acessar serviços
          </Botao>
        </li>
      </ul>

      <Revelar
        efeito="subir"
        atraso={450}
        className="hidden flex-1 border-t border-tinta pt-6 lg:block"
      >
        <div
          id="detalhe-andar"
          aria-live="polite"
          data-saindo={saindo || undefined}
          className="andar-detalhe flex min-h-[13rem] flex-col gap-2"
        >
          <Rotulo tracos="nenhum">{andar.piso}</Rotulo>
          <Titulo as="p" tamanho="subsecao" animarPalavras={false}>
            <Enfase>{andar.nome}</Enfase>
          </Titulo>
          {andar.descricao && <Subtitulo className="lg:text-[clamp(1.125rem,1.39vw,1.25rem)]">{andar.descricao}</Subtitulo>}
          <Texto tom="cinza" className="text-sm italic">
            {FONTE_ANDARES}
          </Texto>
        </div>
        <Botao href="/servicos" variante="contorno" className="mt-5">
          Acessar serviços
        </Botao>
      </Revelar>
    </div>
  );
}
