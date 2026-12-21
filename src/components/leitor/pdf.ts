import type { PDFDocumentLoadingTask, PDFDocumentProxy } from "pdfjs-dist";

export type { PDFDocumentLoadingTask, PDFDocumentProxy };

const TAMANHO_DO_PEDACO = 256 * 1024;
const TENTATIVAS = 3;

const ARQUIVOS_DE_APOIO = {
  wasmUrl: "/pdfjs/wasm/",
  cMapUrl: "/pdfjs/cmaps/",
  cMapPacked: true,
  standardFontDataUrl: "/pdfjs/standard_fonts/",
  iccUrl: "/pdfjs/iccs/",
  useWorkerFetch: false,
};

type PdfJs = typeof import("pdfjs-dist");
type Biblioteca = { pdfjs: PdfJs; worker: InstanceType<PdfJs["PDFWorker"]> };

let biblioteca: Promise<Biblioteca> | null = null;

function carregarBiblioteca() {
  biblioteca ??= (import("pdfjs-dist/legacy/build/pdf.mjs") as Promise<PdfJs>)
    .then((pdfjs) => {
      pdfjs.GlobalWorkerOptions.workerSrc = new URL(
        "pdfjs-dist/legacy/build/pdf.worker.min.mjs",
        import.meta.url,
      ).toString();
      return { pdfjs, worker: new pdfjs.PDFWorker() };
    })
    .catch((erro) => {
      biblioteca = null;
      throw erro;
    });
  return biblioteca;
}

const esperar = (ms: number) => new Promise((pronto) => setTimeout(pronto, ms));

async function buscarTrecho(url: string, inicio: number, fim: number) {
  const resposta = await fetch(url, { credentials: "same-origin", headers: { Range: `bytes=${inicio}-${fim - 1}` } });
  if (resposta.status !== 206) return null;
  const total = Number(resposta.headers.get("Content-Range")?.split("/")[1]);
  return { dados: new Uint8Array(await resposta.arrayBuffer()), total };
}

async function buscarTrechoComNovasTentativas(url: string, inicio: number, fim: number) {
  for (let tentativa = 1; ; tentativa++) {
    try {
      const trecho = await buscarTrecho(url, inicio, fim);
      if (trecho) return trecho;
    } catch {}
    if (tentativa === TENTATIVAS) throw new Error("Trecho do PDF indisponível");
    await esperar(600 * tentativa);
  }
}

function criarTransporte(pdfjs: PdfJs, url: string, total: number, inicio: Uint8Array, aoFalhar: () => void) {
  const transporte = new pdfjs.PDFDataRangeTransport(total, inicio);
  transporte.requestDataRange = (comeco: number, fim: number) => {
    buscarTrechoComNovasTentativas(url, comeco, fim)
      .then((trecho) => transporte.onDataRange(comeco, trecho.dados))
      .catch(aoFalhar);
  };
  return transporte;
}

export type ModoDeAbertura = "por-partes" | "inteiro";

export async function abrirPdf(
  url: string,
  modo: ModoDeAbertura = "por-partes",
  aoFalhar: () => void = () => {},
): Promise<PDFDocumentLoadingTask> {
  const { pdfjs, worker } = await carregarBiblioteca();

  if (modo === "por-partes") {
    const primeiro = await buscarTrecho(url, 0, TAMANHO_DO_PEDACO).catch(() => null);
    if (primeiro && Number.isInteger(primeiro.total) && primeiro.total > 0) {
      return pdfjs.getDocument({
        ...ARQUIVOS_DE_APOIO,
        worker,
        range: criarTransporte(pdfjs, url, primeiro.total, primeiro.dados, aoFalhar),
        rangeChunkSize: TAMANHO_DO_PEDACO,
        disableAutoFetch: true,
      });
    }
  }

  const dados = await buscarArquivoInteiro(url);
  return pdfjs.getDocument({ ...ARQUIVOS_DE_APOIO, worker, data: dados });
}

export class PdfInexistente extends Error {}

async function buscarArquivoInteiro(url: string) {
  for (let tentativa = 1; ; tentativa++) {
    try {
      const resposta = await fetch(url, { credentials: "same-origin" });
      if (resposta.status === 404) throw new PdfInexistente("PDF não encontrado");
      if (resposta.ok) return new Uint8Array(await resposta.arrayBuffer());
    } catch (erro) {
      if (erro instanceof PdfInexistente) throw erro;
    }
    if (tentativa === TENTATIVAS) throw new Error("PDF indisponível");
    await esperar(600 * tentativa);
  }
}
