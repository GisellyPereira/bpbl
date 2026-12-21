"use client";

import { useEffect, useState } from "react";
import { cn } from "@/components/ui";
import { ControlesAcessibilidade } from "./ControlesAcessibilidade";

const INICIO_DA_ROLAGEM = 24;

export function AcessibilidadeFlutuante() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const conferir = () => setVisivel(window.scrollY > INICIO_DA_ROLAGEM);
    conferir();
    window.addEventListener("scroll", conferir, { passive: true });
    return () => window.removeEventListener("scroll", conferir);
  }, []);

  return (
    <aside
      aria-label="Acessibilidade"
      inert={!visivel}
      className={cn(
        "fixed right-3 bottom-4 z-40 rounded-[8px] bg-[#fffdf8] px-[9px] py-[11px] shadow-[0_10px_28px_-12px_#2a201b59] transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:top-[139px] lg:right-[29px] lg:bottom-auto",
        visivel ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0",
      )}
    >
      <ControlesAcessibilidade vertical />
    </aside>
  );
}
