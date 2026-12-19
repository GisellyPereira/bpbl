"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Botao } from "./Botao";
import { cn } from "./cn";

type TextoRecolhivelProps = {
  children: ReactNode;
  altura?: string;
  className?: string;
};

export function TextoRecolhivel({ children, altura = "20rem", className }: TextoRecolhivelProps) {
  const id = useId();
  const caixa = useRef<HTMLDivElement>(null);
  const [aberto, setAberto] = useState(false);
  const [passaDoLimite, setPassaDoLimite] = useState(false);

  useEffect(() => {
    const elemento = caixa.current;
    const conteudo = elemento?.firstElementChild;
    if (!elemento || !(conteudo instanceof HTMLElement)) return;
    const observador = new ResizeObserver(() => setPassaDoLimite(conteudo.offsetHeight > elemento.clientHeight + 2));
    observador.observe(elemento);
    observador.observe(conteudo);
    return () => observador.disconnect();
  }, []);

  const recolhido = !aberto && passaDoLimite;

  return (
    <div className={className}>
      <div
        id={id}
        ref={caixa}
        className={cn("relative", !aberto && "max-sm:max-h-(--altura-recolhida) max-sm:overflow-hidden")}
        style={{ "--altura-recolhida": altura } as CSSProperties}
      >
        {children}
        {recolhido && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-papel via-papel/85 to-transparent sm:hidden"
          />
        )}
      </div>
      {recolhido && (
        <div className="mt-4 flex justify-center sm:hidden">
          <Botao variante="contorno" aria-expanded={false} aria-controls={id} onClick={() => setAberto(true)}>
            Ver mais
          </Botao>
        </div>
      )}
    </div>
  );
}
