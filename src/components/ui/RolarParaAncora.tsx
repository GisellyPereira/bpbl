"use client";

import { useEffect } from "react";

const PARTE_VISIVEL_DA_TELA = 0.6;

export function RolarParaAncora() {
  useEffect(() => {
    const alvo = window.location.hash && document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    if (!alvo) return;
    const topo = alvo.getBoundingClientRect().top;
    const jaAVista = topo >= 0 && topo <= window.innerHeight * PARTE_VISIVEL_DA_TELA;
    if (!jaAVista) window.dispatchEvent(new Event("rolagem:ancora"));
  }, []);

  return null;
}
