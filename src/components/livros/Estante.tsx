import type { CSSProperties, ReactNode } from "react";
import { Revelar } from "@/components/animacao";
import { cn } from "@/components/ui";

type EstanteProps = {
  children: ReactNode;
  prateleira?: ReactNode;
  atraso?: number;
  className?: string;
  estilo?: CSSProperties;
  classeLista?: string;
  estiloLista?: CSSProperties;
};

export function Estante({ children, prateleira, atraso, className, estilo, classeLista, estiloLista }: EstanteProps) {
  return (
    <Revelar efeito="livros" atraso={atraso} className={className} style={estilo}>
      <ul className={cn("flex items-end", classeLista)} style={estiloLista}>
        {children}
      </ul>
      {prateleira}
    </Revelar>
  );
}

type LivroDaEstanteProps = {
  indice: number;
  className?: string;
  children: ReactNode;
};

export function LivroDaEstante({ indice, className, children }: LivroDaEstanteProps) {
  return (
    <li data-livro className={className} style={{ "--i": indice } as CSSProperties}>
      {children}
    </li>
  );
}
