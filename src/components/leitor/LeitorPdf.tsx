"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { LivroCarregando, useTempoMinimo, type CorLivro } from "@/components/livros";
import { Botao, cn } from "@/components/ui";
import { IconeBaixar, IconeFechar } from "@/components/acervo/Icones";
import { abrirPdf, PdfInexistente, type ModoDeAbertura, type PDFDocumentProxy } from "./pdf";
import { desenharTodasAsPaginas, liberarPaginas, PaginaPdf, type PaginaPronta } from "./PaginaPdf";
import "./leitor.css";

type LeitorPdfProps = {
  aberto: boolean;
  titulo: string;
  detalhes: string;
  url: string;
  nomeArquivo: string;
  cor?: CorLivro;
  onFechar: () => void;
};

const RECUO_DA_PAGINA = 22;
const PRAZO_PARA_ABRIR = 45000;

function comPrazo<T>(promessa: Promise<T>, ms: number) {
  return new Promise<T>((resolver, rejeitar) => {
    const relogio = setTimeout(() => rejeitar(new Error("Tempo esgotado")), ms);
    promessa.then(
      (valor) => {
        clearTimeout(relogio);
        resolver(valor);
      },
      (erro) => {
        clearTimeout(relogio);
        rejeitar(erro);
      },
    );
  });
}

function Leitura({ url, nomeArquivo, cor }: Pick<LeitorPdfProps, "url" | "nomeArquivo" | "cor">) {
  const area = useRef<HTMLDivElement>(null);
  const lista = useRef<HTMLDivElement>(null);
  const [paginas, setPaginas] = useState<PaginaPronta[] | null>(null);
  const [progresso, setProgresso] = useState({ feitas: 0, total: 0 });
  const tempoMinimo = useTempoMinimo();
  const [falhou, setFalhou] = useState<"erro" | "inexistente" | false>(false);
  const [tentativa, setTentativa] = useState(0);
  const [atual, setAtual] = useState(1);

  useEffect(() => {
    let cancelado = false;
    let destruir = () => {};
    let guardadas: PaginaPronta[] = [];
    let modoAtual: ModoDeAbertura = "por-partes";

    const abrirNoModo = async (modo: ModoDeAbertura) => {
      modoAtual = modo;
      destruir();
      const tarefa = await abrirPdf(url, modo, () => {
        if (!cancelado && modoAtual === "por-partes") tentarDeNovo();
      });
      tarefa.promise.catch(() => {});
      destruir = () => void tarefa.destroy().catch(() => {});
      if (cancelado) return destruir();
      const pdf: PDFDocumentProxy = await comPrazo(tarefa.promise, PRAZO_PARA_ABRIR);
      if (cancelado || modoAtual !== modo) return;
      setProgresso({ feitas: 0, total: pdf.numPages });
      const prontas = await desenharTodasAsPaginas(
        pdf,
        () => cancelado || modoAtual !== modo,
        (feitas) => !cancelado && modoAtual === modo && setProgresso({ feitas, total: pdf.numPages }),
      );
      if (cancelado || modoAtual !== modo) return liberarPaginas(prontas);
      guardadas = prontas;
      setPaginas(prontas);
      destruir();
      destruir = () => {};
    };

    const tentarDeNovo = () => {
      setPaginas(null);
      setProgresso({ feitas: 0, total: 0 });
      abrirNoModo("inteiro").catch(
        (erro) => !cancelado && setFalhou(erro instanceof PdfInexistente ? "inexistente" : "erro"),
      );
    };

    abrirNoModo("por-partes").catch(() => !cancelado && modoAtual === "por-partes" && tentarDeNovo());

    return () => {
      cancelado = true;
      destruir();
      liberarPaginas(guardadas);
    };
  }, [url, tentativa]);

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

  const pronto = Boolean(paginas) && tempoMinimo;
  const total = pronto ? (paginas?.length ?? 0) : 0;
  const rotulo =
    progresso.total > 1
      ? `Carregando página ${Math.min(progresso.feitas + 1, progresso.total)} de ${progresso.total}`
      : "Abrindo o PDF";

  return (
    <>
      <div className="flex min-h-0 flex-1 bg-[#e4ddd3] pb-[2px]">
        <nav aria-label="Páginas do PDF" className="hidden w-[165px] shrink-0 flex-col bg-papel sm:flex">
          <p className="px-[16px] pt-[16px] pb-[11px] font-titulo text-sm leading-none font-medium text-tinta">
            Páginas
          </p>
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
                      "flex h-[27.8px] min-w-[26px] items-center justify-center rounded-[3.3px] px-1 font-titulo text-[0.625rem] font-medium text-vinho",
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
          className={cn(
            "relative min-w-0 flex-1 overflow-x-hidden bg-[#fffcf7]",
            pronto ? "overflow-y-auto" : "overflow-y-hidden",
          )}
        >
          {falhou === "inexistente" ? (
            <div className="flex h-full flex-col items-center justify-center gap-5 px-6 text-center">
              <p className="max-w-[320px] font-texto text-base font-extralight text-[#65574e]">
                O arquivo deste PDF ainda não está disponível no acervo digital.
              </p>
            </div>
          ) : falhou ? (
            <div className="flex h-full flex-col items-center justify-center gap-5 px-6 text-center">
              <p className="max-w-[320px] font-texto text-base font-extralight text-[#65574e]">
                Não foi possível abrir este PDF agora. Verifique sua conexão e tente de novo.
              </p>
              <div className="flex flex-wrap justify-center gap-2.5">
                <Botao
                  variante="contorno"
                  onClick={() => {
                    setFalhou(false);
                    setTentativa((anterior) => anterior + 1);
                  }}
                >
                  Tentar de novo
                </Botao>
                <Botao href={url} download={nomeArquivo} variante="vinho">
                  Baixar PDF
                </Botao>
              </div>
            </div>
          ) : (
            <>
              {pronto && paginas && (
                <div className="mx-auto flex max-w-[760px] flex-col gap-5 px-4 py-[22px] sm:px-10 lg:px-16">
                  {paginas.map((pagina, indice) => (
                    <PaginaPdf key={indice} numero={indice + 1} pagina={pagina} />
                  ))}
                </div>
              )}
              {!pronto && (
                <div className="absolute inset-0 flex min-h-[320px] items-center justify-center bg-[#fffcf7] px-4 py-10">
                  <LivroCarregando cor={cor} rotulo={rotulo} />
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <div className="flex h-10 shrink-0 items-center justify-between gap-4 bg-[#fffcf7] px-[19.6px] font-texto text-[0.8125rem] font-extralight text-[#65574e]">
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

export function LeitorPdf({ aberto, titulo, detalhes, url, nomeArquivo, cor, onFechar }: LeitorPdfProps) {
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
      <div className="leitor-pdf-janela flex size-full text-left max-h-[860px] max-w-[1080px] flex-col overflow-hidden bg-papel shadow-[0_16px_55px_0_#261a1340] sm:rounded-[11.4px]">
        <header className="flex min-h-[72px] shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-2.5 border-b border-[#cdc5be] bg-[#fffcf7] px-5 py-3">
          <div className="flex min-w-[min(100%,9rem)] flex-1 flex-col gap-1">
            <h2
              title={titulo}
              className="line-clamp-2 font-titulo text-base leading-[1.3] font-medium text-pretty text-tinta"
            >
              {titulo}
            </h2>
            <p className="font-texto text-xs leading-none font-extralight text-[#65574e]">{detalhes}</p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <a
              href={url}
              download={nomeArquivo}
              className="flex cursor-pointer items-center gap-[7px] rounded-[4.9px] border-[0.8px] border-vinho bg-vinho px-[11.4px] py-[8.2px] font-texto text-sm leading-none font-extralight text-white transition-colors duration-300 hover:bg-vinho/90"
            >
              <IconeBaixar className="size-[11px]" />
              Baixar
            </a>
            <button
              type="button"
              onClick={onFechar}
              className="flex cursor-pointer items-center gap-[7px] rounded-[4.9px] border-[0.8px] border-borda bg-papel px-[11.4px] py-[8.2px] font-texto text-sm leading-none font-extralight text-tinta transition-colors duration-300 hover:bg-areia"
            >
              <IconeFechar className="size-[7px]" />
              Fechar
            </button>
          </div>
        </header>

        {aberto && <Leitura key={url} url={url} nomeArquivo={nomeArquivo} cor={cor} />}
      </div>
    </dialog>
  );
}
