"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { Revelar } from "@/components/animacao";
import { Botao, BotaoFecharDialogo, Dialogo, ImagemCarregavel, useDialogo } from "@/components/ui";
import type { Foto } from "@/lib/galeria";
import { medidas, montarMosaico, MOSAICO_ESTREITO, MOSAICO_LARGO } from "./mosaico";

const POR_VEZ = 33;

const proporcao = (foto: Foto) => (foto.largura > 0 && foto.altura > 0 ? foto.largura / foto.altura : 1.25);

const DISTANCIA_DO_GESTO = 40;

type FotosDoAlbumProps = {
  fotos: Foto[];
  titulo: string;
};

function Seta({ direcao, onClick }: { direcao: "anterior" | "proxima"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direcao === "anterior" ? "Foto anterior" : "Próxima foto"}
      className="flex size-11 shrink-0 items-center justify-center rounded-full font-titulo text-3xl leading-none text-papel/85 transition-colors duration-300 hover:bg-white/10 hover:text-papel"
    >
      <span aria-hidden="true">{direcao === "anterior" ? "‹" : "›"}</span>
    </button>
  );
}

export function FotosDoAlbum({ fotos, titulo }: FotosDoAlbumProps) {
  const [quantidade, setQuantidade] = useState(POR_VEZ);
  const [aberta, setAberta] = useState(0);
  const { ref, abrir, fechar } = useDialogo();
  const inicioDoGesto = useRef<number | null>(null);

  const total = fotos.length;
  const visiveis = fotos.slice(0, quantidade);
  const proporcoes = visiveis.map(proporcao);
  const largo = montarMosaico(proporcoes, MOSAICO_LARGO);
  const estreito = montarMosaico(proporcoes, MOSAICO_ESTREITO);
  const foto = fotos[aberta];

  const ampliar = (indice: number) => {
    setAberta(indice);
    abrir();
  };

  const passar = (passo: number) => setAberta((atual) => (atual + passo + total) % total);

  const aoTeclar = (evento: KeyboardEvent<HTMLDialogElement>) => {
    if (evento.key === "ArrowLeft") passar(-1);
    if (evento.key === "ArrowRight") passar(1);
  };

  const aoSoltar = (evento: PointerEvent<HTMLDivElement>) => {
    if (inicioDoGesto.current === null) return;
    const distancia = evento.clientX - inicioDoGesto.current;
    inicioDoGesto.current = null;
    if (Math.abs(distancia) > DISTANCIA_DO_GESTO) passar(distancia < 0 ? 1 : -1);
  };

  return (
    <>
      <ul className="mx-auto flex max-w-[1040px] flex-wrap gap-2.5 [container-type:inline-size] sm:gap-[25px]">
        {visiveis.map((item, indice) => {
          const celular = medidas(estreito[indice], MOSAICO_ESTREITO);
          const tela = medidas(largo[indice], MOSAICO_LARGO);
          const larguraNaTela = Math.round(largo[indice].fracao * (MOSAICO_LARGO.largura - (largo[indice].vizinhas - 1) * MOSAICO_LARGO.espaco));
          return (
            <Revelar
              as="li"
              efeito="subir"
              key={item.id}
              className="h-(--altura-celular) w-(--largura-celular) min-w-0 sm:h-(--altura-tela) sm:w-(--largura-tela)"
              style={
                {
                  "--largura-celular": celular.largura,
                  "--altura-celular": celular.altura,
                  "--largura-tela": tela.largura,
                  "--altura-tela": tela.altura,
                } as CSSProperties
              }
            >
              <button
                type="button"
                onClick={() => ampliar(indice)}
                aria-haspopup="dialog"
                className="group relative block size-full cursor-pointer overflow-hidden rounded-[8px] bg-esqueleto sm:rounded-[12px]"
              >
                <span className="sr-only">
                  Ampliar a foto {indice + 1} de {total}
                </span>
                <ImagemCarregavel
                  escurecer
                  src={item.src}
                  alt=""
                  fill
                  sizes={`(min-width: 1088px) ${larguraNaTela}px, (min-width: 640px) ${Math.ceil(largo[indice].fracao * 100)}vw, ${Math.ceil(estreito[indice].fracao * 100)}vw`}
                  classeMoldura="absolute inset-0"
                  className="object-cover object-[center_30%] transition-[opacity,scale] duration-[1.2s] ease-out group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 flex justify-end bg-linear-to-t from-black/45 to-transparent px-4 pt-8 pb-3 font-titulo text-xs text-white italic opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  Foto {indice + 1} de {total}
                </span>
              </button>
            </Revelar>
          );
        })}
      </ul>

      <div className="mt-10 flex flex-col items-center gap-[27px] text-center sm:mt-[30px]">
        <p aria-live="polite" className="font-texto text-[0.9375rem] font-light text-cinza sm:text-base">
          Mostrando {visiveis.length} de {total} {total === 1 ? "foto" : "fotos"}
        </p>
        {quantidade < total && (
          <Botao variante="contorno" onClick={() => setQuantidade((atual) => atual + POR_VEZ)}>
            Carregar mais
          </Botao>
        )}
      </div>

      <Dialogo ref={ref} rotulo={`Fotos do álbum ${titulo}`} onKeyDown={aoTeclar}>
        {foto && (
          <div className="flex w-[min(1040px,100%)] flex-col items-center gap-3 sm:gap-4">
            <div className="flex w-full items-center justify-between gap-2">
              <p className="font-titulo text-sm text-papel/85 italic sm:text-base">
                Foto {aberta + 1} de {total}
              </p>
              <BotaoFecharDialogo onFechar={fechar} className="-mr-2" />
            </div>
            <div className="flex w-full items-center justify-center gap-1 sm:gap-3">
              <Seta direcao="anterior" onClick={() => passar(-1)} />
              <div
                className="flex min-w-0 flex-1 touch-pan-y justify-center"
                onPointerDown={(evento) => (inicioDoGesto.current = evento.clientX)}
                onPointerUp={aoSoltar}
                onPointerCancel={() => (inicioDoGesto.current = null)}
              >
                <ImagemCarregavel
                  key={foto.id}
                  src={foto.src}
                  alt={`Foto ${aberta + 1} do álbum ${titulo}`}
                  width={foto.largura}
                  height={foto.altura}
                  sizes="(min-width: 1088px) 960px, 86vw"
                  classeMoldura="max-w-full rounded-[6px]"
                  className="h-auto max-h-[min(720px,76svh)] w-auto max-w-full object-contain select-none"
                  draggable={false}
                />
              </div>
              <Seta direcao="proxima" onClick={() => passar(1)} />
            </div>
            <p className="max-w-[640px] text-center font-texto text-[0.9375rem] text-[#ccb9aa] sm:text-base">{titulo}</p>
          </div>
        )}
      </Dialogo>
    </>
  );
}
