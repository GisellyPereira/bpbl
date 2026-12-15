import { cacheLife, cacheTag } from "next/cache";
import { apiConfigurada, buscarNaApi, desembrulhar, urlCompleta } from "@/lib/api/cliente";

export type Foto = {
  id: string;
  src: string;
  largura: number;
  altura: number;
  legenda?: string;
};

export type Album = {
  id: string;
  titulo: string;
  descricao?: string;
  capa?: Foto;
  totalFotos: number;
  fotos: Foto[];
  data?: string;
};

export type PaginaGaleria = {
  itens: Album[];
  pagina: number;
  totalPaginas: number;
};

type FotoApi = {
  id: string | number;
  url: string;
  largura?: number | null;
  altura?: number | null;
  legenda?: string | null;
};

type AlbumApi = {
  id: string | number;
  titulo: string;
  descricao?: string | null;
  capa?: FotoApi | string | null;
  total_fotos?: number | null;
  total_de_fotos?: number | null;
  fotos?: FotoApi[] | null;
  criado_em?: string | null;
  data?: string | null;
};

function deFotoApi(dto: FotoApi): Foto {
  return {
    id: String(dto.id),
    src: urlCompleta(dto.url) ?? dto.url,
    largura: dto.largura ?? 1200,
    altura: dto.altura ?? 900,
    legenda: dto.legenda ?? undefined,
  };
}

function deAlbumApi(dto: AlbumApi): Album {
  const fotos = (dto.fotos ?? []).map(deFotoApi);
  const capa =
    typeof dto.capa === "string"
      ? deFotoApi({ id: `${dto.id}-capa`, url: dto.capa })
      : dto.capa
        ? deFotoApi(dto.capa)
        : fotos[0];
  return {
    id: String(dto.id),
    titulo: dto.titulo,
    descricao: dto.descricao ?? undefined,
    capa,
    totalFotos: dto.total_fotos ?? dto.total_de_fotos ?? fotos.length,
    fotos,
    data: (dto.data ?? dto.criado_em ?? undefined)?.slice(0, 10),
  };
}

export async function listarAlbuns(pagina = 1, busca?: string): Promise<PaginaGaleria> {
  "use cache";
  cacheLife("hours");
  cacheTag("galeria");

  if (!apiConfigurada) return { itens: [], pagina, totalPaginas: 1 };

  const parametros = new URLSearchParams({ pagina: String(pagina) });
  if (busca) parametros.set("busca", busca);

  const dados = desembrulhar<AlbumApi[] | { itens: AlbumApi[]; pagina?: number; total_de_paginas?: number }>(
    await buscarNaApi(`/api/v1/galeria?${parametros}`),
  );
  const itens = Array.isArray(dados) ? dados : (dados?.itens ?? []);
  return {
    itens: itens.map(deAlbumApi),
    pagina: Array.isArray(dados) ? pagina : (dados?.pagina ?? pagina),
    totalPaginas: Array.isArray(dados) ? 1 : Math.max(1, dados?.total_de_paginas ?? 1),
  };
}

export async function buscarAlbum(id: string): Promise<Album | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("galeria", `album-${id}`);

  if (!apiConfigurada) return null;
  const dados = desembrulhar<AlbumApi>(await buscarNaApi(`/api/v1/galeria/${encodeURIComponent(id)}`));
  return dados ? deAlbumApi(dados) : null;
}
