import type { PDFDocumentProxy } from "./pdf";

export type PaginaPronta = { endereco: string; proporcao: number };

const LARGURA_MAXIMA = 632;
const NITIDEZ_MAXIMA = 2;
const TENTATIVAS = 3;
const QUALIDADE = 0.9;

function paraImagem(canvas: HTMLCanvasElement) {
  return new Promise<Blob>((resolver, rejeitar) =>
    canvas.toBlob(
      (imagem) => (imagem ? resolver(imagem) : rejeitar(new Error("Imagem vazia"))),
      "image/jpeg",
      QUALIDADE,
    ),
  );
}

async function desenharPagina(documento: PDFDocumentProxy, numero: number, canvas: HTMLCanvasElement) {
  const pagina = await documento.getPage(numero);
  const original = pagina.getViewport({ scale: 1 });
  const largura = Math.min(window.innerWidth, LARGURA_MAXIMA) * Math.min(window.devicePixelRatio || 1, NITIDEZ_MAXIMA);
  const viewport = pagina.getViewport({ scale: largura / original.width });
  canvas.width = Math.floor(viewport.width);
  canvas.height = Math.floor(viewport.height);
  const contexto = canvas.getContext("2d");
  if (contexto) {
    contexto.fillStyle = "#ffffff";
    contexto.fillRect(0, 0, canvas.width, canvas.height);
  }
  await pagina.render({ canvas, viewport }).promise;
  const imagem = await paraImagem(canvas);
  pagina.cleanup();
  return { endereco: URL.createObjectURL(imagem), proporcao: original.height / original.width };
}

export async function desenharTodasAsPaginas(
  documento: PDFDocumentProxy,
  cancelado: () => boolean,
  aoAvancar: (feitas: number) => void,
) {
  const canvas = document.createElement("canvas");
  const prontas: PaginaPronta[] = [];
  try {
    for (let numero = 1; numero <= documento.numPages; numero++) {
      for (let tentativa = 1; ; tentativa++) {
        if (cancelado()) return prontas;
        try {
          prontas.push(await desenharPagina(documento, numero, canvas));
          break;
        } catch (erro) {
          if (tentativa >= TENTATIVAS) throw erro;
          await new Promise((pronto) => setTimeout(pronto, 500 * tentativa));
        }
      }
      aoAvancar(numero);
    }
    return prontas;
  } catch (erro) {
    liberarPaginas(prontas);
    throw erro;
  } finally {
    canvas.width = 0;
    canvas.height = 0;
  }
}

export function liberarPaginas(paginas: PaginaPronta[]) {
  for (const pagina of paginas) URL.revokeObjectURL(pagina.endereco);
}

export function PaginaPdf({ numero, pagina }: { numero: number; pagina: PaginaPronta }) {
  return (
    <div
      data-pagina={numero}
      style={{ aspectRatio: `1 / ${pagina.proporcao}` }}
      className="relative w-full overflow-hidden rounded-[1.6px] border-[0.8px] border-[#cbbda9] bg-white shadow-[0_4px_13px_0_#43342626]"
    >
      <img src={pagina.endereco} alt={`Página ${numero}`} decoding="async" className="absolute inset-0 size-full" />
    </div>
  );
}
