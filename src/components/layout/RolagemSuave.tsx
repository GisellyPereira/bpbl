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
let posicaoDoVoltar: number | undefined;
let voltando = false;
let saindo = false;

const enderecoAtual = () => window.location.pathname + window.location.search;

export function RolagemSuave() {
  const lenis = useRef<Lenis | null>(null);
  const caminho = usePathname();

  useEffect(() => {
    history.scrollRestoration = "manual";
    if (!window.location.hash) window.scrollTo(0, 0);

    const guardar = () => {
      if (!voltando && !saindo) posicoes.set(enderecoAtual(), window.scrollY);
    };
    const aoClicar = (evento: MouseEvent) => {
      const link = (evento.target as Element | null)?.closest?.("a[href]");
      if (!link || link.getAttribute("target") === "_blank") return;
      guardar();
      saindo = true;
      window.setTimeout(() => {
        saindo = false;
      }, 1000);
    };
    const aoVoltar = () => {
      voltando = true;
      posicaoDoVoltar = posicoes.get(enderecoAtual());
    };
    window.addEventListener("scroll", guardar, { passive: true });
    window.addEventListener("pointerdown", guardar, { capture: true });
    window.addEventListener("keydown", guardar, { capture: true });
    window.addEventListener("popstate", aoVoltar);
    window.addEventListener("click", aoClicar, { capture: true });
    return () => {
      window.removeEventListener("click", aoClicar, { capture: true });
      window.removeEventListener("scroll", guardar);
      window.removeEventListener("pointerdown", guardar, { capture: true });
      window.removeEventListener("keydown", guardar, { capture: true });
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

    let pararRestauracao = () => {};
    const restaurar = (topo: number) => {
      let encerramento = 0;
      const cabe = () => document.documentElement.scrollHeight - window.innerHeight >= topo - 1;
      const manter = () => {
        if (Math.abs(window.scrollY - topo) > 2) irPara(topo);
        if (cabe() && !encerramento) encerramento = window.setTimeout(() => pararRestauracao(), 1200);
      };
      const observador = new ResizeObserver(manter);
      const limite = window.setTimeout(() => pararRestauracao(), 5000);
      const interromper = () => pararRestauracao();
      pararRestauracao = () => {
        observador.disconnect();
        window.clearTimeout(limite);
        window.clearTimeout(encerramento);
        window.removeEventListener("scroll", manter);
        window.removeEventListener("wheel", interromper);
        window.removeEventListener("touchstart", interromper);
        window.removeEventListener("keydown", interromper);
        window.removeEventListener("pointerdown", interromper);
      };
      observador.observe(document.body);
      window.addEventListener("scroll", manter, { passive: true });
      window.addEventListener("wheel", interromper, { passive: true });
      window.addEventListener("touchstart", interromper, { passive: true });
      window.addEventListener("keydown", interromper);
      window.addEventListener("pointerdown", interromper);
      irPara(topo);
      manter();
    };

    registrarPagina(caminho);
    saindo = false;
    if (voltando) {
      const posicaoSalva = posicaoDoVoltar;
      voltando = false;
      posicaoDoVoltar = undefined;
      if (posicaoSalva !== undefined) restaurar(posicaoSalva);
    } else irParaAncora();
    window.addEventListener("rolagem:ancora", irParaAncora);
    return () => {
      cancelAnimationFrame(quadro);
      pararRestauracao();
      window.removeEventListener("rolagem:ancora", irParaAncora);
    };
  }, [caminho]);

  return null;
}
