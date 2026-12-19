"use client";

import { useState } from "react";
import type { CorLivro } from "@/components/livros";
import { Botao } from "@/components/ui";
import { LeitorPdf } from "@/components/leitor";

type AcoesObraProps = {
  titulo: string;
  detalhes: string;
  pdf: string;
  nomeArquivo: string;
  cor: CorLivro;
};

const tamanho = "flex-1 sm:flex-none [--altura:46px] [--recuo:9px] sm:[--altura:43px] sm:[--recuo:0px] sm:w-[103px]";

export function AcoesObra({ titulo, detalhes, pdf, nomeArquivo, cor }: AcoesObraProps) {
  const [lendo, setLendo] = useState(false);

  return (
    <div className="flex gap-2.5 sm:gap-[15px]">
      <Botao variante="contorno" onClick={() => setLendo(true)} className={tamanho}>
        Abrir PDF
      </Botao>
      <Botao href={pdf} download={nomeArquivo} variante="vinho" className={tamanho}>
        Baixar
      </Botao>
      <LeitorPdf
        aberto={lendo}
        titulo={titulo}
        detalhes={detalhes}
        url={pdf}
        nomeArquivo={nomeArquivo}
        cor={cor}
        onFechar={() => setLendo(false)}
      />
    </div>
  );
}
