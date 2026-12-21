"use client";

import { useState, type MouseEvent, type ReactNode } from "react";
import { LeitorPdf } from "./LeitorPdf";

type Documento = { url: string; titulo: string };

const EH_PDF = /\.pdf$/i;

function nomeDoArquivo(titulo: string) {
  return `${titulo.replace(/\.pdf$/i, "").replace(/[\\/:*?"<>|]+/g, "").trim() || "documento"}.pdf`;
}

export function PreviasDePdf({ children }: { children: ReactNode }) {
  const [documento, setDocumento] = useState<Documento | null>(null);

  const abrir = (evento: MouseEvent<HTMLDivElement>) => {
    if (evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.button !== 0) return;
    const link = (evento.target as HTMLElement).closest<HTMLAnchorElement>("a[href]");
    if (!link || !evento.currentTarget.contains(link)) return;
    const url = new URL(link.href, window.location.href);
    if (!EH_PDF.test(url.pathname)) return;
    evento.preventDefault();
    const titulo = link.textContent?.replace(/\(abre em nova aba\)/i, "").trim() || "Documento";
    setDocumento({ url: url.origin === window.location.origin ? url.pathname + url.search : url.href, titulo });
  };

  return (
    <div onClickCapture={abrir} className="contents">
      {children}
      <LeitorPdf
        aberto={documento !== null}
        titulo={documento?.titulo.replace(/\.pdf$/i, "") ?? ""}
        detalhes="Documento em PDF"
        url={documento?.url ?? ""}
        nomeArquivo={nomeDoArquivo(documento?.titulo ?? "")}
        onFechar={() => setDocumento(null)}
      />
    </div>
  );
}
