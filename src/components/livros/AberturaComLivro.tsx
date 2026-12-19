"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { CorLivro } from "./CapaLivro";
import { LivroCarregando } from "./LivroCarregando";

export const DURACAO_DA_ABERTURA = 5000;

export function useTempoMinimo(duracao = DURACAO_DA_ABERTURA) {
  const [passou, setPassou] = useState(false);

  useEffect(() => {
    const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const espera = setTimeout(() => setPassou(true), semMovimento ? 0 : duracao);
    return () => clearTimeout(espera);
  }, [duracao]);

  return passou;
}

type AberturaComLivroProps = {
  cor?: CorLivro;
  rotulo?: string;
  className?: string;
  children: ReactNode;
};

export function AberturaComLivro({ cor, rotulo, className, children }: AberturaComLivroProps) {
  const conteudo = useRef<HTMLDivElement>(null);
  const carregado = useRef(false);
  const [pronto, setPronto] = useState(false);

  useEffect(() => {
    const elemento = conteudo.current;
    if (!elemento) return;
    const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const verificar = () => {
      if (!elemento.querySelector(":scope > :not(template, script)")) return;
      carregado.current = true;
      if (semMovimento) setPronto(true);
    };
    verificar();
    const observador = new MutationObserver(verificar);
    observador.observe(elemento, { childList: true });
    return () => observador.disconnect();
  }, []);

  return (
    <>
      {!pronto && (
        <div
          className={className}
          onAnimationIteration={(evento) => {
            if (evento.animationName === "livro-carregando-abrir" && carregado.current) setPronto(true);
          }}
        >
          <LivroCarregando cor={cor} rotulo={rotulo} />
        </div>
      )}
      <div ref={conteudo} hidden={!pronto} className="contents">
        {children}
      </div>
    </>
  );
}
