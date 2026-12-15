import type { PDFDocumentLoadingTask, PDFDocumentProxy } from "pdfjs-dist";

export type { PDFDocumentLoadingTask, PDFDocumentProxy };

const TAMANHO_DO_PEDACO = 256 * 1024;

const ARQUIVOS_DE_APOIO = {
  wasmUrl: "/pdfjs/wasm/",
  cMapUrl: "/pdfjs/cmaps/",
  cMapPacked: true,
  standardFontDataUrl: "/pdfjs/standard_fonts/",
  iccUrl: "/pdfjs/iccs/",
};

type PdfJs = typeof import("pdfjs-dist");
type Biblioteca = { pdfjs: PdfJs; worker: InstanceType<PdfJs["PDFWorker"]> };

let biblioteca: Promise<Biblioteca> | null = null;

function carregarBiblioteca() {
  biblioteca ??= import("pdfjs-dist").then((pdfjs) => {
    pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();
    return { pdfjs, worker: new pdfjs.PDFWorker() };
  });
  return biblioteca;
}

async function buscarTrecho(url: string, inicio: number, fim: number) {
  const resposta = await fetch(url, { headers: { Range: `bytes=${inicio}-${fim - 1}` } });
  if (resposta.status !== 206) return null;
  const total = Number(resposta.headers.get("Content-Range")?.split("/")[1]);
  return { dados: new Uint8Array(await resposta.arrayBuffer()), total };
}

function criarTransporte(pdfjs: PdfJs, url: string, total: number, inicio: Uint8Array) {
  const transporte = new pdfjs.PDFDataRangeTransport(total, inicio);
  transporte.requestDataRange = (comeco: number, fim: number) => {
    buscarTrecho(url, comeco, fim)
      .then((trecho) => trecho && transporte.onDataRange(comeco, trecho.dados))
      .catch(() => {});
  };
  return transporte;
}

export async function abrirPdf(url: string): Promise<PDFDocumentLoadingTask> {
  const { pdfjs, worker } = await carregarBiblioteca();
  const primeiro = await buscarTrecho(url, 0, TAMANHO_DO_PEDACO).catch(() => null);

  if (primeiro && Number.isInteger(primeiro.total) && primeiro.total > 0) {
    return pdfjs.getDocument({
      ...ARQUIVOS_DE_APOIO,
      worker,
      range: criarTransporte(pdfjs, url, primeiro.total, primeiro.dados),
      rangeChunkSize: TAMANHO_DO_PEDACO,
      disableAutoFetch: true,
    });
  }

  return pdfjs.getDocument({ ...ARQUIVOS_DE_APOIO, worker, url });
}
