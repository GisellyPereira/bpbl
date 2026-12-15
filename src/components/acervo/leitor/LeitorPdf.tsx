"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Botao, cn } from "@/components/ui";
import { IconeFechar } from "../Icones";
import { abrirPdf, type PDFDocumentProxy } from "./pdf";
import { PaginaPdf } from "./PaginaPdf";
import "./leitor.css";

type LeitorPdfProps = {
  aberto: boolean;
  titulo: string;
  detalhes: string;
  url: string;
  nomeArquivo: string;
  onFechar: () => void;
};

type Documento = { pdf: PDFDocumentProxy; proporcao: number };

const RECUO_DA_PAGINA = 22;

function Leitura({ url, nomeArquivo }: Pick<LeitorPdfProps, "url" | "nomeArquivo">) {
  const area = useRef<HTMLDivElement>(null);
  const lista = useRef<HTMLDivElement>(null);
  const [documento, setDocumento] = useState<Documento | null>(null);
  const [falhou, setFalhou] = useState(false);
  const [atual, setAtual] = useState(1);

  useEffect(() => {
    let cancelado = false;
    let destruir = () => {};

    abrirPdf(url)
      .then(async (tarefa) => {
        tarefa.promise.catch(() => {});
        destruir = () => void tarefa.destroy().catch(() => {});
        if (cancelado) return destruir();
        const pdf = await tarefa.promise;
        const primeira = (await pdf.getPage(1)).getViewport({ scale: 1 });
        if (!cancelado) setDocumento({ pdf, proporcao: primeira.height / primeira.width });
      })
      .catch(() => !cancelado && setFalhou(true));

    return () => {
      cancelado = true;
      destruir();
    };
  }, [url]);

  useEffect(() => {
    lista.current?.querySelector(`[data-ir-para="${atual}"]`)?.scrollIntoView({ block: "nearest" });
  }, [atual]);

  const acompanharRolagem = () => {
    const rolagem = area.current;
    if (!rolagem) return;
    const linha = rolagem.scrollTop + rolagem.clientHeight / 3;
    let visivel = 1;
    for (const folha of rolagem.querySelectorAll<HTMLElement>("[data-pagina]")) {
      if (folha.offsetTop > linha) break;
      visivel = Number(folha.dataset.pagina);
    }
    setAtual(visivel);
  };

  const irPara = (numero: number) => {
    const folha = area.current?.querySelector<HTMLElement>(`[data-pagina="${numero}"]`);
    if (folha) area.current?.scrollTo({ top: folha.offsetTop - RECUO_DA_PAGINA, behavior: "smooth" });
  };

  const total = documento?.pdf.numPages ?? 0;

  return (
    <>
      <div className="flex min-h-0 flex-1 bg-[#e4ddd3] pb-[2px]">
        <nav
          aria-label="Páginas do PDF"
          className="hidden w-[165px] shrink-0 flex-col bg-papel sm:flex"
        >
          <p className="px-[16px] pt-[16px] pb-[11px] font-titulo text-sm leading-none font-medium text-tinta">Páginas</p>
          <div
            ref={lista}
            data-lenis-prevent
            className="flex min-h-0 flex-1 flex-col gap-[11px] overflow-y-auto px-[16px] pb-[16px] [scrollbar-color:#d8cdbe_transparent] [scrollbar-width:thin]"
          >
            {Array.from({ length: total }, (_, indice) => {
              const numero = indice + 1;
              const ativa = numero === atual;
              return (
                <button
                  key={numero}
                  type="button"
                  data-ir-para={numero}
                  aria-current={ativa ? "page" : undefined}
                  onClick={() => irPara(numero)}
                  className={cn(
                    "flex h-[43.4px] w-full shrink-0 cursor-pointer items-center gap-2 rounded-[4.9px] border-[0.8px] pl-2 text-left transition-colors duration-300",
                    ativa ? "border-vinho bg-[#f5e6e8]" : "border-[#cdc5be] bg-[#fffcf7] hover:bg-[#f5e6e8]/50",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-[27.8px] min-w-[26px] items-center justify-center rounded-[3.3px] px-1 font-titulo text-[10px] font-medium text-vinho",
                      ativa ? "bg-[#fffcf7]" : "bg-[#f5e6e8]",
                    )}
                  >
                    {numero}
                  </span>
                  <span className="font-texto text-sm font-light text-vinho">Página {numero}</span>
                </button>
              );
            })}
          </div>
        </nav>

        <div
          ref={area}
          data-lenis-prevent
          onScroll={acompanharRolagem}
          className="relative min-w-0 flex-1 overflow-x-hidden overflow-y-auto bg-[#fffcf7]"
        >
          {falhou ? (
            <div className="flex h-full flex-col items-center justify-center gap-5 px-6 text-center">
              <p className="max-w-[320px] font-texto text-base font-extralight text-[#65574e]">
                Não foi possível abrir este PDF aqui. Baixe o arquivo para ler no seu dispositivo.
              </p>
              <Botao href={url} download={nomeArquivo} variante="vinho">
                Baixar PDF
              </Botao>
            </div>
          ) : documento ? (
            <div className="mx-auto flex max-w-[760px] flex-col gap-5 px-4 py-[22px] sm:px-10 lg:px-16">
              {Array.from({ length: total }, (_, indice) => (
                <PaginaPdf
                  key={indice}
                  documento={documento.pdf}
                  numero={indice + 1}
                  proporcaoInicial={documento.proporcao}
                  area={area}
                />
              ))}
            </div>
          ) : (
            <div className="mx-auto flex max-w-[760px] flex-col px-4 py-[22px] sm:px-10 lg:px-16">
              <div className="relative flex aspect-[1/1.3] w-full animate-pulse items-center justify-center rounded-[1.6px] border-[0.8px] border-[#cbbda9] bg-[#f8f0e1]">
                <span className="font-texto text-sm font-extralight text-[#65574e]">Abrindo o PDF…</span>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex h-10 shrink-0 items-center justify-between gap-4 bg-[#fffcf7] px-[19.6px] font-texto text-[13px] font-extralight text-[#65574e]">
        <p className="hidden sm:block">Role para ver as páginas ou selecione uma na lateral.</p>
        <p className="sm:hidden">Role para ver as páginas.</p>
        {total > 0 && (
          <p className="shrink-0 tabular-nums">
            {atual} de {total}
          </p>
        )}
      </div>
    </>
  );
}

export function LeitorPdf({ aberto, titulo, detalhes, url, nomeArquivo, onFechar }: LeitorPdfProps) {
  const dialogo = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const elemento = dialogo.current;
    if (!elemento) return;
    if (aberto && !elemento.open) {
      elemento.showModal();
      window.dispatchEvent(new Event("rolagem:pausar"));
    }
    if (!aberto && elemento.open) elemento.close();
  }, [aberto]);

  const fecharAoClicarFora = (evento: MouseEvent<HTMLDialogElement>) => {
    if (evento.target === evento.currentTarget) onFechar();
  };

  return (
    <dialog
      ref={dialogo}
      aria-label={`Leitura: ${titulo}`}
      onClick={fecharAoClicarFora}
      onClose={() => {
        window.dispatchEvent(new Event("rolagem:retomar"));
        onFechar();
      }}
      className="leitor-pdf"
    >
      <div className="leitor-pdf-janela flex size-full max-h-[860px] max-w-[1080px] flex-col overflow-hidden bg-papel shadow-[0_16px_55px_0_#261a1340] sm:rounded-[11.4px]">
        <header className="flex min-h-[72px] shrink-0 items-center justify-between gap-4 border-b border-[#cdc5be] bg-[#fffcf7] px-5 py-3">
          <div className="flex min-w-0 flex-col gap-1">
            <h2 title={titulo} className="line-clamp-2 font-titulo text-base leading-[1.3] font-medium text-pretty text-tinta">{titulo}</h2>
            <p className="font-texto text-xs leading-none font-extralight text-[#65574e]">{detalhes}</p>
          </div>
          <button
            type="button"
            onClick={onFechar}
            className="flex shrink-0 cursor-pointer items-center gap-[7px] rounded-[4.9px] border-[0.8px] border-borda bg-papel px-[11.4px] py-[8.2px] font-texto text-sm leading-none font-extralight text-tinta transition-colors duration-300 hover:bg-areia"
          >
            <IconeFechar className="size-[7px]" />
            Fechar
          </button>
        </header>

        {aberto && <Leitura key={url} url={url} nomeArquivo={nomeArquivo} />}
      </div>
    </dialog>
  );
}
