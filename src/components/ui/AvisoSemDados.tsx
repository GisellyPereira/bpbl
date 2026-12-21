import type { ReactNode } from "react";
import { Cartao } from "./Cartao";
import { cn } from "./cn";
import { Texto } from "./Texto";
import { Titulo } from "./Titulo";

type AvisoSemDadosProps = {
  titulo: string;
  children: ReactNode;
  className?: string;
};

export function AvisoSemDados({ titulo, children, className }: AvisoSemDadosProps) {
  return (
    <Cartao
      tom="areia"
      role="status"
      className={cn("mx-auto flex w-full max-w-[560px] flex-col items-center gap-2 text-center", className)}
    >
      <Titulo as="p" tamanho="card" animarPalavras={false}>
        {titulo}
      </Titulo>
      <Texto tom="cinza" className="max-w-[420px]">
        {children}
      </Texto>
    </Cartao>
  );
}
