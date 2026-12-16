import type { ReactNode } from "react";
import { Revelar } from "@/components/animacao";
import { cn } from "./cn";
import { Rotulo } from "./Rotulo";
import { Subtitulo } from "./Subtitulo";
import { Titulo } from "./Titulo";

type CabecalhoSecaoProps = {
  rotulo: string;
  tracos?: "nenhum" | "inicio" | "ambos";
  id?: string;
  subtitulo?: ReactNode;
  centralizado?: boolean;
  className?: string;
  classeTitulo?: string;
  children: ReactNode;
};

export function CabecalhoSecao({
  rotulo,
  tracos,
  id,
  subtitulo,
  centralizado = true,
  className,
  classeTitulo,
  children,
}: CabecalhoSecaoProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2 sm:gap-3",
        centralizado && "items-center text-center",
        className,
      )}
    >
      <Revelar efeito="subir">
        <Rotulo tracos={tracos} className="text-balance">
          {rotulo}
        </Rotulo>
      </Revelar>
      <Revelar efeito="texto">
        <Titulo id={id} tamanho="bloco" className={classeTitulo}>
          {children}
        </Titulo>
      </Revelar>
      {subtitulo && (
        <Revelar efeito="subir" className="max-w-[560px]">
          <Subtitulo>{subtitulo}</Subtitulo>
        </Revelar>
      )}
    </div>
  );
}
