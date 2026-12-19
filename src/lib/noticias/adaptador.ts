import type { Imagem, Noticia } from "./tipos";
import { criarSlug, semCaixaAlta } from "@/lib/texto";

export type NoticiaApi = {
  id: string | number;
  titulo: string;
  descricao?: string | null;
  imagem?: string | null;
  legenda_imagem?: string | null;
  anexos?: string | string[] | null;
  status?: number | string | null;
  data?: string | null;
  data_publicacao?: string | null;
  publicada_em?: string | null;
  criada_em?: string | null;
  created_at?: string | null;
  categoria?: string | { slug?: string; nome?: string } | null;
};

const LARGURA_PADRAO = 368;
const ALTURA_PADRAO = 460;

const CATEGORIA_PADRAO = { slug: "noticia", nome: "Notícia" };

export const TEXTO_PADRAO = [
  "A Biblioteca Pública Benedito Leite compartilha esta notícia com o público como parte do seu compromisso de manter a comunidade informada sobre as ações, os eventos e as novidades da instituição. Ao longo do ano, a Biblioteca promove atividades culturais, encontros literários, exposições, oficinas e projetos de incentivo à leitura, sempre abertos a pessoas de todas as idades.",
  "Para saber mais sobre esta notícia, fale com a nossa equipe pelos canais de atendimento ou visite a Biblioteca, de segunda a sexta-feira, das 8h30 às 18h30. Acompanhe também as nossas redes sociais para ficar por dentro de toda a programação.",
];

const ENTIDADES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  ndash: "–",
  mdash: "—",
  hellip: "…",
  laquo: "«",
  raquo: "»",
  ordm: "º",
  ordf: "ª",
};

function decodificarEntidades(texto: string) {
  return texto.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (original, codigo: string) => {
    if (codigo[0] === "#") {
      const numero = codigo[1]?.toLowerCase() === "x" ? parseInt(codigo.slice(2), 16) : parseInt(codigo.slice(1), 10);
      return Number.isFinite(numero) ? String.fromCodePoint(numero) : original;
    }
    return ENTIDADES[codigo.toLowerCase()] ?? original;
  });
}

export function htmlParaParagrafos(html: string | null | undefined): string[] {
  if (!html) return [];
  const comMarcacao = html
    .replace(/\r\n?/g, "\n")
    .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, "")
    .replace(/<a\b[^>]*href\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi, (_, href: string, texto: string) => {
      const rotulo = texto.replace(/<[^>]+>/g, "").trim();
      return rotulo ? `[${rotulo}](${href.trim()})` : "";
    })
    .replace(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_, __, texto: string) => {
      const limpo = texto.replace(/<[^>]+>/g, "").trim();
      return limpo ? `**${limpo}**` : "";
    })
    .replace(/<(em|i)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_, __, texto: string) => {
      const limpo = texto.replace(/<[^>]+>/g, "").trim();
      return limpo ? `*${limpo}*` : "";
    })
    .replace(/<br\s*\/?>\s*<br\s*\/?>/gi, "\n\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|h[1-6]|li|blockquote|tr)>/gi, "\n\n")
    .replace(/<li\b[^>]*>/gi, "• ")
    .replace(/<[^>]+>/g, "");

  return decodificarEntidades(comMarcacao)
    .split(/\n\s*\n/)
    .map((paragrafo) =>
      paragrafo
        .split("\n")
        .map((linha) => linha.replace(/[ \t\u00a0]+/g, " ").trim())
        .filter(Boolean)
        .join("\n"),
    )
    .filter((paragrafo) => /[\p{L}\p{N}]/u.test(paragrafo));
}

function resumir(paragrafos: string[], limite = 180) {
  const texto = paragrafos
    .join(" ")
    .replace(/\s*\n\s*/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1");
  if (texto.length <= limite) return texto;
  return `${texto.slice(0, limite).replace(/\s+\S*$/, "")}…`;
}

export function dataDoArquivo(caminho: string | null | undefined) {
  const data = caminho?.match(/\/(\d{4})\.(\d{2})\.(\d{2})-[^/]*$/);
  return data ? `${data[1]}-${data[2]}-${data[3]}` : "";
}

export function paraDataIso(valor: string | null | undefined) {
  if (!valor) return "";
  const iso = valor.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (iso) return `${iso[1]}-${iso[2]}-${iso[3]}`;
  const br = valor.match(/^(\d{2})\/(\d{2})\/(\d{4})/);
  if (br) return `${br[3]}-${br[2]}-${br[1]}`;
  return "";
}

function listaDeAnexos(anexos: NoticiaApi["anexos"]) {
  const lista = Array.isArray(anexos) ? anexos : (anexos ?? "").split(/[\n,;]+/);
  return lista.map((anexo) => anexo.trim()).filter(Boolean);
}

function nomeDoArquivo(caminho: string) {
  const nome = decodeURIComponent(caminho.split(/[?#]/)[0].split("/").pop() ?? caminho);
  return nome || "Anexo";
}

function categoria(valor: NoticiaApi["categoria"]) {
  if (!valor) return CATEGORIA_PADRAO;
  if (typeof valor === "string") return { slug: criarSlug("", valor).replace(/^-/, "") || "noticia", nome: valor };
  return { slug: valor.slug ?? CATEGORIA_PADRAO.slug, nome: valor.nome ?? CATEGORIA_PADRAO.nome };
}

export function estaPublicada(dto: NoticiaApi) {
  return dto.status === undefined || dto.status === null || Number(dto.status) === 1;
}

export function deNoticiaApi(dto: NoticiaApi, urlCompleta: (caminho?: string | null) => string | undefined): Noticia {
  const paragrafos = htmlParaParagrafos(dto.descricao).filter((paragrafo) => paragrafo.trim());
  const corpo = paragrafos.length ? paragrafos : TEXTO_PADRAO;
  const src = urlCompleta(dto.imagem);
  const titulo = semCaixaAlta(decodificarEntidades(dto.titulo.replace(/<[^>]+>/g, "")).trim());
  const textoLegenda = semCaixaAlta(decodificarEntidades(dto.legenda_imagem ?? "").trim());
  const legenda = textoLegenda && textoLegenda.toLowerCase() !== titulo.toLowerCase() ? textoLegenda : undefined;

  const imagem: Imagem | undefined = src
    ? { src, alt: legenda ?? titulo, largura: LARGURA_PADRAO, altura: ALTURA_PADRAO }
    : undefined;

  return {
    slug: criarSlug(dto.id, titulo),
    categoria: categoria(dto.categoria),
    titulo,
    resumo: resumir(corpo),
    data:
      paraDataIso(dto.data_publicacao ?? dto.publicada_em ?? dto.data ?? dto.criada_em ?? dto.created_at) ||
      dataDoArquivo(dto.imagem) ||
      dataDoArquivo(listaDeAnexos(dto.anexos)[0]),
    imagem,
    cartaz: imagem && { ...imagem, legenda },
    corpo,
    anexos: listaDeAnexos(dto.anexos).flatMap((caminho) => {
      const url = urlCompleta(caminho);
      return url ? [{ url, nome: nomeDoArquivo(caminho) }] : [];
    }),
  };
}

export function listaDeNoticiasApi(resposta: unknown): NoticiaApi[] {
  const itens: unknown[] = Array.isArray(resposta)
    ? resposta
    : resposta && typeof resposta === "object" && "data" in resposta
      ? ([] as unknown[]).concat((resposta as { data: unknown }).data ?? [])
      : [];

  return itens
    .map((item) =>
      item && typeof item === "object" && "success" in item && "data" in item
        ? (item as { success: boolean; data: unknown }).success
          ? (item as { data: unknown }).data
          : null
        : item,
    )
    .flatMap((item) => (Array.isArray(item) ? item : [item]))
    .filter(
      (item): item is NoticiaApi =>
        Boolean(item) && typeof item === "object" && "id" in (item as object) && "titulo" in (item as object),
    );
}
