"use client";

import { useRef, type MouseEvent } from "react";
import { cn, ImagemCarregavel } from "@/components/ui";
import { dataCurta } from "@/lib/noticias/formatar";
import type { Imagem } from "@/lib/noticias/tipos";
import { CapaCartaz } from "./CapaCartaz";
import "./noticias.css";

type CartazAmpliavelProps = {
  imagem?: Imagem & { legenda?: string };
  titulo: string;
  data: string;
  className?: string;
};

export function CartazAmpliavel({ imagem, titulo, data, className }: CartazAmpliavelProps) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const proporcao = imagem ? imagem.largura / imagem.altura : 368 / 460;

  const abrir = () => {
    dialogo.current?.showModal();
    window.dispatchEvent(new Event("rolagem:pausar"));
  };

  const fechar = () => dialogo.current?.close();

  const fecharAoClicarFora = (evento: MouseEvent<HTMLDialogElement>) => {
    if (evento.target === evento.currentTarget) fechar();
  };

  if (!imagem) {
    return (
      <figure className={cn("flex flex-col gap-4", className)}>
        <CapaCartaz proporcao={proporcao} sizes="436px" />
      </figure>
    );
  }

  return (
    <figure className={cn("flex flex-col gap-4", className)}>
      <button
        type="button"
        onClick={abrir}
        aria-haspopup="dialog"
        className="group relative block w-full cursor-pointer text-left"
      >
        <span className="sr-only">Ampliar o cartaz: {imagem.alt}</span>
        <CapaCartaz imagem={imagem} proporcao={proporcao} sizes="(min-width: 1024px) 436px, 90vw" />
        <span
          aria-hidden="true"
          className="absolute top-[2.5%] right-[5.5%] rounded-[5px] border border-tinta/18 bg-papel px-3 py-1.5 font-texto text-[13px] leading-none text-vinho shadow-[0_6px_14px_-10px_rgb(42_33_28/0.6)] transition-[translate,background-color] duration-300 ease-out group-hover:-translate-y-0.5 group-hover:bg-papel-claro sm:text-[15px]"
        >
          Ampliar imagem
        </span>
      </button>
      <figcaption className="font-texto text-sm text-cinza italic sm:text-[15px]">Cartaz publicado pela Biblioteca</figcaption>

      <dialog
        ref={dialogo}
        aria-label={`Cartaz: ${titulo}`}
        onClick={fecharAoClicarFora}
        onClose={() => window.dispatchEvent(new Event("rolagem:retomar"))}
        className="cartaz-dialogo"
      >
        <div className="flex w-[min(480px,100%)] flex-col items-center gap-4">
          <div className="flex max-w-full flex-col items-end gap-2">
            <button
              type="button"
              onClick={fechar}
              className="-mr-2 flex items-center gap-1.5 rounded-full px-2.5 py-1 font-texto text-[15px] text-papel/85 transition-colors duration-300 hover:bg-white/10 hover:text-papel"
            >
              Fechar
              <span aria-hidden="true" className="text-xl leading-none">
                ×
              </span>
            </button>
            <ImagemCarregavel
              src={imagem.src}
              alt={imagem.alt}
              width={imagem.largura}
              height={imagem.altura}
              sizes="(min-width: 520px) 480px, 92vw"
              classeMoldura="max-w-full"
              className="h-auto max-h-[min(600px,64svh)] w-auto max-w-full object-contain"
            />
          </div>
          <div className="flex flex-col items-center gap-1.5 text-center">
            <p className="font-titulo text-[17px] leading-[1.35] font-medium text-papel sm:text-xl">{titulo}</p>
            {data && (
              <p className="font-texto text-[13px] tracking-[0.07em] text-[#ccb9aa] uppercase sm:text-[15px]">
                {dataCurta(data)}
              </p>
            )}
          </div>
        </div>
      </dialog>
    </figure>
  );
}
