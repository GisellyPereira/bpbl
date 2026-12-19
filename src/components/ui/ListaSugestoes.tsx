"use client";

import { cn } from "./cn";
import type { Sugestoes } from "./useSugestoes";

type ListaSugestoesProps = {
  sugestoes: Sugestoes;
  rotulo?: string;
  className?: string;
};

export function ListaSugestoes({ sugestoes, rotulo = "Sugestões de obras", className }: ListaSugestoesProps) {
  const { id, lista, visivel, destaque, setDestaque, ir } = sugestoes;
  if (!visivel) return null;

  return (
    <ul
      ref={lista}
      id={id}
      role="listbox"
      aria-label={rotulo}
      data-lenis-prevent
      className={cn(
        "mt-2 max-h-[232px] divide-y divide-pauta overflow-y-auto overscroll-contain rounded-md border border-pauta bg-[#fffdf8] text-left [scrollbar-color:#d8cdbe_transparent] [scrollbar-width:thin] sm:max-h-[188px] sm:absolute sm:left-0 sm:z-30 sm:mt-0 sm:divide-y-0 sm:rounded-t-none sm:rounded-b-[10px] sm:border-0 sm:pb-2.5 sm:shadow-[0_24px_30px_-28px_#2a201bcc]",
        className,
      )}
    >
      {sugestoes.sugestoes.map((sugestao, indice) => (
        <li key={sugestao.href} id={`${id}-${indice}`} role="option" aria-selected={indice === destaque}>
          <a
            href={sugestao.href}
            onClick={(evento) => {
              evento.preventDefault();
              ir(sugestao.href);
            }}
            onMouseEnter={() => setDestaque(indice)}
            className={cn(
              "block px-3 py-2.5 font-texto text-[0.875rem] leading-[1.3] font-extralight text-[#7d746f] transition-colors duration-200 sm:mx-[11px] sm:rounded-md sm:px-[14px] sm:py-[9px] sm:text-base sm:leading-[1.35]",
              indice === destaque && "bg-amarelo-claro/70 text-tinta",
            )}
          >
            {sugestao.titulo}
          </a>
        </li>
      ))}
    </ul>
  );
}
