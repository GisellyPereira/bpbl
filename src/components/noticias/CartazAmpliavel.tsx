"use client";

import { BotaoFecharDialogo, cn, Dialogo, ImagemCarregavel, useDialogo } from "@/components/ui";
import { dataCurta } from "@/lib/noticias/formatar";
import type { Imagem } from "@/lib/noticias/tipos";
import { CapaCartaz } from "./CapaCartaz";

type CartazAmpliavelProps = {
  imagem?: Imagem & { legenda?: string };
  titulo: string;
  data: string;
  className?: string;
};

export function CartazAmpliavel({ imagem, titulo, data, className }: CartazAmpliavelProps) {
  const { ref, abrir, fechar } = useDialogo();
  const proporcao = imagem ? imagem.largura / imagem.altura : 368 / 460;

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
          className="absolute top-[2.5%] right-[5.5%] rounded-[5px] border border-tinta/18 bg-papel px-3 py-1.5 font-texto text-[0.8125rem] leading-none text-vinho shadow-[0_6px_14px_-10px_rgb(42_33_28/0.6)] transition-[translate,background-color] duration-300 ease-out group-hover:-translate-y-0.5 group-hover:bg-papel-claro sm:text-[0.9375rem]"
        >
          Ampliar imagem
        </span>
      </button>
      <figcaption className="font-texto text-sm text-cinza italic sm:text-[0.9375rem]">Cartaz publicado pela Biblioteca</figcaption>

      <Dialogo ref={ref} rotulo={`Cartaz: ${titulo}`}>
        <div className="flex w-[min(480px,100%)] flex-col items-center gap-4">
          <div className="flex max-w-full flex-col items-end gap-2">
            <BotaoFecharDialogo onFechar={fechar} className="-mr-2" />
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
            <p className="font-titulo text-[1.0625rem] leading-[1.35] font-medium text-papel sm:text-xl">{titulo}</p>
            {data && (
              <p className="font-texto text-[0.8125rem] tracking-[0.07em] text-[#ccb9aa] uppercase sm:text-[0.9375rem]">
                {dataCurta(data)}
              </p>
            )}
          </div>
        </div>
      </Dialogo>
    </figure>
  );
}
