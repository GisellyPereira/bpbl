"use client";

import { useState, type MouseEvent, type ReactNode } from "react";
import type { CorLivro } from "@/components/livros";
import { LeitorPdf } from "./LeitorPdf";

type PreviaPdfProps = {
  pdf: string;
  titulo: string;
  detalhes?: string;
  cor?: CorLivro;
  children: ReactNode;
};

function nomeDoArquivo(titulo: string) {
  return `${titulo.replace(/[\\/:*?"<>|]+/g, "").trim()}.pdf`;
}

export function PreviaPdf({ pdf, titulo, detalhes = "Documento em PDF", cor, children }: PreviaPdfProps) {
  const [aberto, setAberto] = useState(false);

  const abrir = (evento: MouseEvent<HTMLSpanElement>) => {
    if (evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.button !== 0) return;
    const link = (evento.target as HTMLElement).closest("a[href]");
    if (!link || !evento.currentTarget.contains(link)) return;
    evento.preventDefault();
    setAberto(true);
  };

  return (
    <>
      <span onClickCapture={abrir} className="contents">
        {children}
      </span>
      <LeitorPdf
        aberto={aberto}
        titulo={titulo}
        detalhes={detalhes}
        url={pdf}
        nomeArquivo={nomeDoArquivo(titulo)}
        cor={cor}
        onFechar={() => setAberto(false)}
      />
    </>
  );
}
