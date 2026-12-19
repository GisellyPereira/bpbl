"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import type { PDFDocumentProxy } from "./pdf";

type PaginaPdfProps = {
  documento: PDFDocumentProxy;
  numero: number;
  proporcaoInicial: number;
  area: RefObject<HTMLElement | null>;
};

const ANTECEDENCIA = "1200px 0px";

export function PaginaPdf({ documento, numero, proporcaoInicial, area }: PaginaPdfProps) {
  const folha = useRef<HTMLDivElement>(null);
  const tela = useRef<HTMLCanvasElement>(null);
  const [proporcao, setProporcao] = useState(proporcaoInicial);
  const [perto, setPerto] = useState(false);

  useEffect(() => {
    const elemento = folha.current;
    if (!elemento) return;
    const observador = new IntersectionObserver(([entrada]) => setPerto(entrada.isIntersecting), {
      root: area.current,
      rootMargin: ANTECEDENCIA,
    });
    observador.observe(elemento);
    return () => observador.disconnect();
  }, [area]);

  useEffect(() => {
    const canvas = tela.current;
    if (!canvas) return;

    if (!perto) {
      canvas.style.opacity = "0";
      canvas.width = 0;
      canvas.height = 0;
      return;
    }

    let cancelado = false;
    let tarefa: ReturnType<Awaited<ReturnType<PDFDocumentProxy["getPage"]>>["render"]> | undefined;

    (async () => {
      const pagina = await documento.getPage(numero);
      if (cancelado || !folha.current) return;
      const original = pagina.getViewport({ scale: 1 });
      setProporcao(original.height / original.width);

      const escala = (folha.current.clientWidth * window.devicePixelRatio) / original.width;
      const viewport = pagina.getViewport({ scale: escala });
      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      tarefa = pagina.render({ canvas, viewport });
      await tarefa.promise;
      if (!cancelado) canvas.style.opacity = "1";
    })().catch(() => {});

    return () => {
      cancelado = true;
      tarefa?.cancel();
    };
  }, [perto, documento, numero]);

  return (
    <div
      ref={folha}
      data-pagina={numero}
      style={{ aspectRatio: `1 / ${proporcao}` }}
      className="relative w-full overflow-hidden rounded-[1.6px] border-[0.8px] border-[#cbbda9] bg-[#f8f0e1] shadow-[0_4px_13px_0_#43342626]"
    >
      <span className="absolute inset-0 flex items-center justify-center font-texto text-sm font-extralight text-[#65574e]">
        Página {numero}
      </span>
      <canvas
        ref={tela}
        aria-label={`Página ${numero}`}
        className="absolute inset-0 size-full bg-[#f8f0e1] opacity-0 transition-opacity duration-300"
      />
    </div>
  );
}
