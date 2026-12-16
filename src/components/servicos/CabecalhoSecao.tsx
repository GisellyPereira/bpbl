import type { ReactNode } from "react";
import { Revelar } from "@/components/animacao";
import { cn, Rotulo, Titulo } from "@/components/ui";

type CabecalhoSecaoProps = {
  rotulo: string;
  id?: string;
  centralizado?: boolean;
  className?: string;
  children: ReactNode;
};

export function CabecalhoSecao({
  rotulo,
  id,
  centralizado = true,
  className,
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
        <Rotulo className="text-balance">{rotulo}</Rotulo>
      </Revelar>
      <Revelar efeito="texto">
        <Titulo id={id} tamanho="bloco">
          {children}
        </Titulo>
      </Revelar>
    </div>
  );
}
