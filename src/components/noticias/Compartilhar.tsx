"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { cn } from "@/components/ui";

const estiloLink =
  "font-texto text-[15px] text-vinho underline decoration-1 underline-offset-[3px] transition-[text-decoration-color] duration-300 hover:decoration-transparent sm:text-base";

async function copiar(texto: string) {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    const campo = document.createElement("textarea");
    campo.value = texto;
    campo.setAttribute("readonly", "");
    campo.style.cssText = "position:fixed;opacity:0;pointer-events:none";
    document.body.append(campo);
    campo.select();
    try {
      return document.execCommand("copy");
    } catch {
      return false;
    } finally {
      campo.remove();
    }
  }
}

export function Compartilhar({ titulo, className }: { titulo: string; className?: string }) {
  const [aviso, setAviso] = useState<"copiado" | "falhou" | null>(null);
  const espera = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(espera.current), []);

  const prepararWhatsApp = (evento: MouseEvent<HTMLAnchorElement>) => {
    const texto = `${titulo} ${window.location.href}`;
    evento.currentTarget.href = `https://wa.me/?text=${encodeURIComponent(texto)}`;
  };

  const copiarLink = async () => {
    setAviso((await copiar(window.location.href)) ? "copiado" : "falhou");
    window.clearTimeout(espera.current);
    espera.current = window.setTimeout(() => setAviso(null), 2400);
  };

  return (
    <div className={cn("flex flex-wrap items-center gap-x-5 gap-y-2", className)}>
      <p className="font-texto text-[12px] tracking-[0.16em] text-cinza uppercase sm:text-[13px]">Compartilhar</p>
      <a
        href={`https://wa.me/?text=${encodeURIComponent(titulo)}`}
        onClick={prepararWhatsApp}
        target="_blank"
        rel="noopener noreferrer"
        className={estiloLink}
      >
        WhatsApp
      </a>
      <button type="button" onClick={copiarLink} className={estiloLink}>
        {aviso === "copiado" ? "Link copiado" : aviso === "falhou" ? "Não deu para copiar" : "Copiar link"}
      </button>
      <span role="status" className="sr-only">
        {aviso === "copiado" ? "Link da notícia copiado" : aviso === "falhou" ? "Não foi possível copiar o link" : ""}
      </span>
    </div>
  );
}
