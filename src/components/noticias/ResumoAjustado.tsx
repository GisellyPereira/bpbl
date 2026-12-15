"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { cn } from "@/components/ui";

type ResumoAjustadoProps = {
  children: ReactNode;
  className?: string;
};

export function ResumoAjustado({ children, className }: ResumoAjustadoProps) {
  const caixa = useRef<HTMLDivElement>(null);
  const texto = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const elementoCaixa = caixa.current;
    const elementoTexto = texto.current;
    if (!elementoCaixa || !elementoTexto) return;

    const ajustar = () => {
      const estilo = elementoTexto.style;
      estilo.removeProperty("display");
      estilo.removeProperty("-webkit-box-orient");
      estilo.removeProperty("-webkit-line-clamp");
      estilo.removeProperty("overflow");

      if (getComputedStyle(elementoTexto).webkitLineClamp !== "none") return;

      const disponivel = elementoCaixa.clientHeight;
      if (elementoTexto.scrollHeight <= disponivel + 1) return;

      const alturaLinha = parseFloat(getComputedStyle(elementoTexto).lineHeight);
      const linhas = Math.max(1, Math.floor(disponivel / alturaLinha));
      estilo.setProperty("display", "-webkit-box");
      estilo.setProperty("-webkit-box-orient", "vertical");
      estilo.setProperty("-webkit-line-clamp", String(linhas));
      estilo.setProperty("overflow", "hidden");
    };

    ajustar();
    const observador = new ResizeObserver(ajustar);
    observador.observe(elementoCaixa.closest("[data-limite-resumo]") ?? elementoCaixa);
    document.fonts?.ready.then(ajustar);
    return () => observador.disconnect();
  }, []);

  return (
    <div ref={caixa} className="min-h-0 shrink overflow-hidden">
      <p ref={texto} className={cn("line-clamp-6 md:line-clamp-none", className)}>
        {children}
      </p>
    </div>
  );
}
