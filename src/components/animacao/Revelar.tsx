"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

export type EfeitoRevelar = "subir" | "esquerda" | "escala" | "desfoque" | "texto" | "livros" | "selo";

type RevelarProps = {
  as?: ElementType;
  efeito?: EfeitoRevelar;
  atraso?: number;
  imediato?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
} & Record<string, unknown>;

let observador: IntersectionObserver | null = null;

const LIMIARES = Array.from({ length: 101 }, (_, i) => i / 100);

const PASSO = 70;
const ATRASO_MAXIMO = 350;

let fila: { elemento: Element; inicio: number }[] = [];

const vemAntes = (a: Element, b: Element) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);

function liberar(novos: Element[]) {
  const agora = performance.now();
  fila = fila.filter((item) => item.inicio > agora && item.elemento.isConnected);

  for (const elemento of novos.sort((a, b) => (vemAntes(a, b) ? -1 : 1))) {
    const proprio = Math.min(Number((elemento as HTMLElement).dataset.atraso) || 0, ATRASO_MAXIMO);
    let inicio = agora + proprio;
    for (const item of fila) {
      if (vemAntes(item.elemento, elemento)) inicio = Math.max(inicio, item.inicio + PASSO);
    }
    fila.push({ elemento, inicio });
    (elemento as HTMLElement).style.setProperty("--atraso", `${Math.round(inicio - agora)}ms`);
    elemento.setAttribute("data-visivel", "");
  }
}

const lidos = new WeakSet<Element>();

function observar(elemento: Element) {
  observador ??= new IntersectionObserver(
    (entradas) => {
      const novos: Element[] = [];
      for (const entrada of entradas) {
        const primeiraLeitura = !lidos.has(entrada.target);
        lidos.add(entrada.target);
        const { top, bottom } = entrada.boundingClientRect;
        if (primeiraLeitura && top < window.innerHeight && bottom > 0) {
          novos.push(entrada.target);
          observador?.unobserve(entrada.target);
          continue;
        }
        if (!entrada.isIntersecting) continue;
        const alturaTela = entrada.rootBounds?.height ?? window.innerHeight;
        const visivel =
          entrada.intersectionRatio >= 0.12 || entrada.intersectionRect.height >= alturaTela * 0.25;
        if (!visivel) continue;
        novos.push(entrada.target);
        observador?.unobserve(entrada.target);
      }
      liberar(novos);
    },
    { rootMargin: "0px 0px -12% 0px", threshold: LIMIARES },
  );
  observador.observe(elemento);
  return () => {
    observador?.unobserve(elemento);
    lidos.delete(elemento);
  };
}

export function Revelar({
  as: Tag = "div",
  efeito = "subir",
  atraso = 0,
  imediato = false,
  style,
  children,
  ...props
}: RevelarProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const elemento = ref.current;
    if (!elemento) return;
    if (imediato) {
      const quadro = requestAnimationFrame(() => liberar([elemento]));
      return () => {
        cancelAnimationFrame(quadro);
        elemento.removeAttribute("data-visivel");
      };
    }
    const pararDeObservar = observar(elemento);
    return () => {
      pararDeObservar();
      elemento.removeAttribute("data-visivel");
    };
  }, [imediato]);

  return (
    <Tag
      ref={ref}
      data-revelar={efeito}
      data-atraso={atraso || undefined}
      style={style}
      {...props}
    >
      {children}
    </Tag>
  );
}
