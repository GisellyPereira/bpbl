import type { ReactNode } from "react";
import { Revelar } from "@/components/animacao";
import { Enfase, Texto, Titulo } from "@/components/ui";

export function CabecalhoGaleria({ children }: { children: ReactNode }) {
  return (
    <>
      <Revelar efeito="texto">
        <Titulo as="h1" tamanho="destaque" className="text-center">
          A Biblioteca em{" "}
          <br />
          <Enfase>fotografias</Enfase>
        </Titulo>
      </Revelar>
      <Revelar efeito="subir" className="mt-4 sm:mt-[22px]">
        <Texto tom="cinza" className="mx-auto max-w-[330px] text-center font-extralight sm:max-w-[360px]">
          {children}
        </Texto>
      </Revelar>
    </>
  );
}
