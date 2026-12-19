import type { ReactNode } from "react";
import { Revelar } from "@/components/animacao";
import { Rotulo, Texto, Titulo } from "@/components/ui";

type CabecalhoEixoProps = {
  id: string;
  rotulo: string;
  titulo: ReactNode;
  children: ReactNode;
  lado?: boolean;
};

export function CabecalhoEixo({ id, rotulo, titulo, children, lado = false }: CabecalhoEixoProps) {
  if (!lado) {
    return (
      <div className="flex flex-col items-center gap-3 text-center">
        <Revelar efeito="subir">
          <Rotulo tracos="nenhum">{rotulo}</Rotulo>
        </Revelar>
        <Revelar efeito="texto">
          <Titulo id={id} tamanho="secao" className="font-medium">
            {titulo}
          </Titulo>
        </Revelar>
        <Revelar efeito="subir" atraso={200} className="mt-2">
          <Texto tamanho="medio" tom="cinza" className="max-w-[520px]">
            {children}
          </Texto>
        </Revelar>
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-[minmax(0,500fr)_minmax(0,700fr)] md:items-start md:gap-10">
      <div className="flex flex-col gap-3">
        <Revelar efeito="subir">
          <Rotulo tracos="nenhum">{rotulo}</Rotulo>
        </Revelar>
        <Revelar efeito="texto">
          <Titulo id={id} tamanho="secao" className="font-medium">
            {titulo}
          </Titulo>
        </Revelar>
      </div>
      <Revelar efeito="subir" atraso={200} className="md:pt-7">
        <Texto tamanho="medio" tom="cinza" className="max-w-[640px]">
          {children}
        </Texto>
      </Revelar>
    </div>
  );
}
