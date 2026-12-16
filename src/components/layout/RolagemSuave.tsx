"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { registrarPagina } from "@/components/ui";

const desacelerar = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

function topoDe(elemento: Element) {
  const margem = parseFloat(getComputedStyle(elemento).scrollMarginTop) || 0;
  return elemento.getBoundingClientRect().top + window.scrollY - margem;
}

const posicoes = new Map<string, number>();
let voltando = false;

const enderecoAtual = () => window.location.pathname + window.location.search;

export function RolagemSuave() {
  const lenis = useRef<Lenis | null>(null);
  const caminho = usePathname();

  useEffect(() => {
    history.scrollRestoration = "manual";
    if (!window.location.hash) window.scrollTo(0, 0);

    const guardar = () => posicoes.set(enderecoAtual(), window.scrollY);
    const aoVoltar = () => {
      voltando = true;
    };
    window.addEventListener("scroll", guardar, { passive: true });
    window.addEventListener("popstate", aoVoltar);
    return () => {
      window.removeEventListener("scroll", guardar);
      window.removeEventListener("popstate", aoVoltar);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const instancia = new Lenis({
      autoRaf: true,
      anchors: true,
      duration: 1.4,
      easing: desacelerar,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.5,
    });
    lenis.current = instancia;
    const pausar = () => instancia.stop();
    const retomar = () => instancia.start();
    window.addEventListener("rolagem:pausar", pausar);
    window.addEventListener("rolagem:retomar", retomar);
    return () => {
      window.removeEventListener("rolagem:pausar", pausar);
      window.removeEventListener("rolagem:retomar", retomar);
      instancia.destroy();
      lenis.current = null;
    };
  }, []);

  useEffect(() => {
    const irPara = (topo: number) => {
      lenis.current?.scrollTo(topo, { immediate: true, force: true });
      window.scrollTo(0, topo);
    };

    let quadro = 0;
    const irParaAncora = () => {
      cancelAnimationFrame(quadro);
      const ancora = decodeURIComponent(window.location.hash.slice(1));
      if (!ancora) {
        irPara(0);
        return;
      }

      let tentativas = 0;
      const procurar = () => {
        const alvo = document.getElementById(ancora);
        if (alvo) {
          irPara(Math.max(0, topoDe(alvo)));
          return;
        }
        if (++tentativas < 60) quadro = requestAnimationFrame(procurar);
      };
      procurar();
    };

    const restaurar = (topo: number) => {
      let tentativas = 0;
      const tentar = () => {
        const cabe = document.documentElement.scrollHeight - window.innerHeight >= topo;
        if (cabe || ++tentativas >= 60) {
          irPara(topo);
          return;
        }
        quadro = requestAnimationFrame(tentar);
      };
      tentar();
    };

    registrarPagina(caminho);
    const posicaoSalva = voltando ? posicoes.get(enderecoAtual()) : undefined;
    voltando = false;
    if (posicaoSalva !== undefined) restaurar(posicaoSalva);
    else irParaAncora();
    window.addEventListener("rolagem:ancora", irParaAncora);
    return () => {
      cancelAnimationFrame(quadro);
      window.removeEventListener("rolagem:ancora", irParaAncora);
    };
  }, [caminho]);

  return null;
}
