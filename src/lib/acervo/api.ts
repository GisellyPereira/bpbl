import { cacheLife, cacheTag } from "next/cache";
import { apiConfigurada, buscarNaApi, desembrulhar, urlCompleta } from "@/lib/api/cliente";
import { idDoSlug } from "@/lib/texto";
import { deObraApi, type ObraApi } from "./adaptador";
import { categoriaPorSlug } from "./categorias";
import type { FiltrosAcervo, Obra, PaginaAcervo, Sugestao } from "./tipos";

export const OBRAS_POR_PAGINA = 20;
const LIMITE_DA_BUSCA = 255;
const SUGESTOES = 10;

type RespostaLista = { itens: ObraApi[]; pagina: number; total_de_paginas: number };

function parametros({ pagina = 1, busca, categoria }: FiltrosAcervo) {
  const parametros = new URLSearchParams({ pagina: String(pagina) });
  const termo = busca?.trim().slice(0, LIMITE_DA_BUSCA);
  if (termo) parametros.set("titulo", termo);
  const categoriaEscolhida = categoriaPorSlug(categoria);
  if (categoriaEscolhida) parametros.set("categoria_id", categoriaEscolhida.id);
  return parametros;
}

export async function listarAcervo(filtros: FiltrosAcervo = {}): Promise<PaginaAcervo> {
  "use cache";
  cacheTag("acervo");

  const pagina = filtros.pagina ?? 1;
  if (!apiConfigurada) {
    cacheLife("hours");
    return { itens: [], pagina, totalPaginas: 1 };
  }

  try {
    const dados = desembrulhar<RespostaLista>(await buscarNaApi(`/api/v1/acervo?${parametros(filtros)}`));
    cacheLife("hours");
    return {
      itens: (dados?.itens ?? []).map((dto) => deObraApi(dto, urlCompleta)),
      pagina: dados?.pagina ?? pagina,
      totalPaginas: Math.max(1, dados?.total_de_paginas ?? 1),
    };
  } catch (erro) {
    console.error("[acervo] Falha ao buscar /api/v1/acervo:", erro);
    cacheLife("minutes");
    return { itens: [], pagina, totalPaginas: 1 };
  }
}

export async function buscarObra(slug: string): Promise<Obra | null> {
  "use cache";
  const id = idDoSlug(slug);
  cacheTag("acervo", `obra-${id}`);

  if (!apiConfigurada) {
    cacheLife("hours");
    return null;
  }

  try {
    const dados = desembrulhar<ObraApi>(await buscarNaApi(`/api/v1/acervo/${encodeURIComponent(id)}`));
    cacheLife("hours");
    return dados ? deObraApi(dados, urlCompleta) : null;
  } catch (erro) {
    console.error(`[acervo] Falha ao buscar a obra ${id}:`, erro);
    cacheLife("minutes");
    return null;
  }
}

export async function contarObras(): Promise<number> {
  "use cache";
  cacheTag("acervo");

  const primeira = await listarAcervo();
  if (!primeira.itens.length) {
    cacheLife("minutes");
    return 0;
  }
  const ultima =
    primeira.totalPaginas > 1 ? await listarAcervo({ pagina: primeira.totalPaginas }) : primeira;
  cacheLife("hours");
  return (primeira.totalPaginas - 1) * OBRAS_POR_PAGINA + ultima.itens.length;
}

export async function sugerirObras(busca: string): Promise<Sugestao[]> {
  const termo = busca.trim();
  if (termo.length < 2) return [];
  const { itens } = await listarAcervo({ busca: termo });
  return itens.slice(0, SUGESTOES).map((obra) => ({ titulo: obra.tituloCompleto, href: `/acervo/${obra.slug}` }));
}
