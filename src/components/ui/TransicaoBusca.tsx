"use client";

import { useRouter } from "next/navigation";
import { createContext, useContext, useTransition, type ReactNode } from "react";
import { cn } from "./cn";

type Transicao = {
  pendente: boolean;
  navegar: (endereco: string, antes?: () => void) => void;
};

const Contexto = createContext<Transicao | null>(null);

export function TransicaoBusca({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [pendente, iniciar] = useTransition();

  const navegar = (endereco: string, antes?: () => void) =>
    iniciar(() => {
      antes?.();
      router.push(endereco, { scroll: false });
    });

  return <Contexto value={{ pendente, navegar }}>{children}</Contexto>;
}

export function useTransicaoBusca() {
  const transicao = useContext(Contexto);
  if (!transicao) throw new Error("useTransicaoBusca precisa estar dentro de TransicaoBusca");
  return transicao;
}

export function ResultadosEmEspera({ children }: { children: ReactNode }) {
  const { pendente } = useTransicaoBusca();
  return (
    <div
      aria-busy={pendente}
      className={cn("transition-opacity duration-300", pendente && "pointer-events-none opacity-40")}
    >
      {children}
    </div>
  );
}
