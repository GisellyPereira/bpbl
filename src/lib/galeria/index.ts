import { cacheLife, cacheTag } from "next/cache";
import { apiConfigurada, buscarNaApi, desembrulhar, urlCompleta } from "@/lib/api/cliente";
import { criarSlug, idDoSlug, semCaixaAlta } from "@/lib/texto";

export type Foto = {
  id: string;
  src: string;
  largura: number;
  altura: number;
};

export type Album = {
  id: string;
  slug: string;
  titulo: string;
  data?: string;
  totalFotos: number;
  capa?: Foto;
  fotos: Foto[];
};

export type FiltrosGaleria = {
  busca?: string;
  ano?: number;
  pagina: number;
};

export type PaginaGaleria = {
  itens: Album[];
  pagina: number;
  totalPaginas: number;
  total: number;
};

export type NumerosDaGaleria = {
  total: number;
  primeiroAno?: number;
  ultimoAno?: number;
};

type FotoApi = {
  id: string | number;
  url: string;
  largura?: number | null;
  altura?: number | null;
};

type AlbumApi = {
  id: string | number;
  titulo: string;
  data?: string | null;
  total_fotos?: number | null;
  capa?: FotoApi | null;
  fotos?: FotoApi[] | null;
};

type ListaApi = {
  albuns?: AlbumApi[];
  pagina?: number;
  total_paginas?: number;
  total_albuns?: number;
};

function deFotoApi(dto: FotoApi): Foto | null {
  const src = urlCompleta(dto.url);
  if (!src) return null;
  return { id: String(dto.id), src, largura: dto.largura || 640, altura: dto.altura || 512 };
}

function deAlbumApi(dto: AlbumApi): Album {
  const titulo = semCaixaAlta(dto.titulo.trim());
  const fotos = (dto.fotos ?? []).flatMap((foto) => deFotoApi(foto) ?? []);
  return {
    id: String(dto.id),
    slug: criarSlug(dto.id, titulo),
    titulo,
    data: dto.data?.slice(0, 10) || undefined,
    totalFotos: dto.total_fotos ?? fotos.length,
    capa: (dto.capa && deFotoApi(dto.capa)) || fotos[0],
    fotos,
  };
}

type ParametrosDaUrl = Record<string, string | string[] | undefined>;

const primeiro = (valor: string | string[] | undefined) => (Array.isArray(valor) ? valor[0] : valor);

export function filtrosDaGaleria(parametros: ParametrosDaUrl): FiltrosGaleria {
  const pagina = Number(primeiro(parametros.pagina));
  const ano = primeiro(parametros.ano);
  return {
    busca: primeiro(parametros.q)?.trim().slice(0, 255) || undefined,
    ano: ano && /^\d{4}$/.test(ano) ? Number(ano) : undefined,
    pagina: Number.isInteger(pagina) && pagina > 0 ? pagina : 1,
  };
}

const ALBUNS_POR_PAGINA = 12;

async function paginaDaApi(pagina: number, busca?: string) {
  "use cache";
  cacheLife("hours");
  cacheTag("galeria");

  const parametros = new URLSearchParams({ pagina: String(pagina) });
  if (busca) parametros.set("busca", busca);
  try {
    const dados = desembrulhar<ListaApi>(await buscarNaApi(`/api/v1/galeria?${parametros}`));
    const itens = (dados?.albuns ?? []).map(deAlbumApi);
    return { itens, total: dados?.total_albuns ?? itens.length };
  } catch (erro) {
    console.error("[galeria] Falha ao buscar /api/v1/galeria:", erro);
    cacheLife("minutes");
    return { itens: [], total: 0 };
  }
}

const ano = (album?: Album) => (album?.data ? Number(album.data.slice(0, 4)) : undefined);

async function todosOsAlbuns(busca?: string): Promise<Album[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("galeria");

  const primeira = await paginaDaApi(1, busca);
  const porPagina = Math.max(1, primeira.itens.length);
  const paginas = Math.ceil(primeira.total / porPagina);
  const demais = await Promise.all(
    Array.from({ length: Math.max(0, paginas - 1) }, (_, indice) => paginaDaApi(indice + 2, busca)),
  );
  return [primeira, ...demais].flatMap((lote) => lote.itens);
}

export async function anosDaGaleria(): Promise<number[]> {
  if (!apiConfigurada) return [];
  const anos = new Set((await todosOsAlbuns()).flatMap((album) => ano(album) ?? []));
  return [...anos].sort((a, b) => b - a);
}

export async function listarAlbuns({ busca, ano: anoEscolhido, pagina }: FiltrosGaleria): Promise<PaginaGaleria> {
  if (!apiConfigurada) return { itens: [], pagina, totalPaginas: 1, total: 0 };

  if (anoEscolhido) {
    const doAno = (await todosOsAlbuns(busca)).filter((album) => ano(album) === anoEscolhido);
    const inicio = (pagina - 1) * ALBUNS_POR_PAGINA;
    return {
      itens: doAno.slice(inicio, inicio + ALBUNS_POR_PAGINA),
      pagina,
      totalPaginas: Math.max(1, Math.ceil(doAno.length / ALBUNS_POR_PAGINA)),
      total: doAno.length,
    };
  }

  const primeira = await paginaDaApi(1, busca);
  const porPaginaDaApi = Math.max(1, primeira.itens.length);
  const inicio = (pagina - 1) * ALBUNS_POR_PAGINA;
  const fim = inicio + ALBUNS_POR_PAGINA;
  const paginasDaApi = Array.from(
    { length: Math.ceil(fim / porPaginaDaApi) - Math.floor(inicio / porPaginaDaApi) },
    (_, indice) => Math.floor(inicio / porPaginaDaApi) + indice + 1,
  );
  const lotes = await Promise.all(
    paginasDaApi.map((numero) => (numero === 1 ? primeira : paginaDaApi(numero, busca))),
  );
  const deslocamento = (paginasDaApi[0] - 1) * porPaginaDaApi;
  return {
    itens: lotes.flatMap((lote) => lote.itens).slice(inicio - deslocamento, fim - deslocamento),
    pagina,
    totalPaginas: Math.max(1, Math.ceil(primeira.total / ALBUNS_POR_PAGINA)),
    total: primeira.total,
  };
}

export async function numerosDaGaleria(): Promise<NumerosDaGaleria> {
  "use cache";
  cacheLife("hours");
  cacheTag("galeria");

  if (!apiConfigurada) return { total: 0 };
  const primeira = await listarAlbuns({ pagina: 1 });
  const ultima =
    primeira.totalPaginas > 1 ? await listarAlbuns({ pagina: primeira.totalPaginas }) : primeira;
  const anos = [...primeira.itens, ...ultima.itens].flatMap((album) => ano(album) ?? []);
  return {
    total: primeira.total,
    primeiroAno: anos.length ? Math.min(...anos) : undefined,
    ultimoAno: anos.length ? Math.max(...anos) : undefined,
  };
}

export async function buscarAlbum(slug: string): Promise<Album | null> {
  "use cache";
  cacheLife("hours");
  const id = idDoSlug(slug);
  cacheTag("galeria", `album-${id}`);

  if (!apiConfigurada) return null;
  try {
    const dados = desembrulhar<AlbumApi>(await buscarNaApi(`/api/v1/galeria/${encodeURIComponent(id)}`));
    return dados ? deAlbumApi(dados) : null;
  } catch (erro) {
    console.error(`[galeria] Falha ao buscar /api/v1/galeria/${id}:`, erro);
    cacheLife("minutes");
    return null;
  }
}

const SUGESTOES = 8;

export async function sugerirAlbuns(busca: string): Promise<{ titulo: string; href: string }[]> {
  const termo = busca.trim();
  if (termo.length < 2 || !apiConfigurada) return [];
  const { itens } = await paginaDaApi(1, termo);
  return itens.slice(0, SUGESTOES).map((album) => ({ titulo: album.titulo, href: `/galeria/${album.slug}` }));
}
