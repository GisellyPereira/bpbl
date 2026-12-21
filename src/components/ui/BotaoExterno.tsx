"use client";

import { useEffect, useRef, useState, type ComponentPropsWithoutRef, type MouseEvent, type ReactNode } from "react";

type BotaoExternoProps = Omit<ComponentPropsWithoutRef<"a">, "children"> & {
  conteudo: ReactNode;
  conteudoCarregando: ReactNode;
};

const ESPERA = 3000;

export function BotaoExterno({ conteudo, conteudoCarregando, onClick, ...link }: BotaoExternoProps) {
  const [abrindo, setAbrindo] = useState(false);
  const espera = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    if (!abrindo) return;
    const encerrar = () => setAbrindo(false);
    espera.current = setTimeout(encerrar, ESPERA);
    window.addEventListener("focus", encerrar);
    return () => {
      clearTimeout(espera.current);
      window.removeEventListener("focus", encerrar);
    };
  }, [abrindo]);

  const aoClicar = (evento: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(evento);
    if (!evento.defaultPrevented) setAbrindo(true);
  };

  return (
    <a {...link} onClick={aoClicar} aria-busy={abrindo || undefined}>
      {abrindo ? conteudoCarregando : conteudo}
    </a>
  );
}
