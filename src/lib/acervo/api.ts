import { cacheLife, cacheTag } from "next/cache";
import { apiConfigurada, buscarNaApi, desembrulhar, urlCompleta } from "@/lib/api/cliente";
import { idDoSlug } from "@/lib/texto";
import { deObraApi, type ObraApi } from "./adaptador";
import { categoriaDaApi, type CategoriaApi } from "./categorias";
import type { Categoria, FiltrosAcervo, NumerosDaBusca, Obra, PaginaAcervo, Sugestao } from "./tipos";

export const OBRAS_POR_PAGINA = 20;
const LIMITE_DA_BUSCA = 255;
const SUGESTOES = 10;
const PAGINAS_POR_VEZ = 8;

type RespostaLista = { itens: ObraApi[]; pagina: number; total_de_paginas: number };

export async function listarCategorias(): Promise<Categoria[]> {
  "use cache";
  cacheTag("acervo", "categorias");

  if (!apiConfigurada) {
    cacheLife("hours");
    return [];
  }

  try {
    const dados = desembrulhar<CategoriaApi[]>(await buscarNaApi("/api/v1/acervo/categorias"));
    cacheLife("hours");
    return (dados ?? [])
      .filter((categoria) => categoria.id && categoria.nome)
      .map(categoriaDaApi);
  } catch (erro) {
    console.error("[acervo] Falha ao buscar /api/v1/acervo/categorias:", erro);
    cacheLife("minutes");
    return [];
  }
}

export async function buscarCategoria(slug: string | undefined) {
  if (!slug) return undefined;
  return (await listarCategorias()).find((categoria) => categoria.slug === slug);
}

export async function validarFiltros(filtros: FiltrosAcervo): Promise<FiltrosAcervo> {
  return { ...filtros, categoria: (await buscarCategoria(filtros.categoria))?.slug };
}

async function parametros({ pagina = 1, busca, categoria }: FiltrosAcervo) {
  const parametros = new URLSearchParams({ pagina: String(pagina) });
  const termo = busca?.trim().slice(0, LIMITE_DA_BUSCA);
  if (termo) parametros.set("titulo", termo);
  const categoriaEscolhida = await buscarCategoria(categoria);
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
    const dados = desembrulhar<RespostaLista>(await buscarNaApi(`/api/v1/acervo?${await parametros(filtros)}`));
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

async function todasAsPaginas(filtros: FiltrosAcervo, primeira: PaginaAcervo) {
  const paginas = [primeira];
  for (let inicio = 2; inicio <= primeira.totalPaginas; inicio += PAGINAS_POR_VEZ) {
    const fim = Math.min(inicio + PAGINAS_POR_VEZ - 1, primeira.totalPaginas);
    const numeros = Array.from({ length: fim - inicio + 1 }, (_, indice) => inicio + indice);
    paginas.push(...(await Promise.all(numeros.map((pagina) => listarAcervo({ ...filtros, pagina })))));
  }
  return paginas.flatMap((pagina) => pagina.itens);
}

export async function numerosDaBusca({ busca, categoria }: FiltrosAcervo): Promise<NumerosDaBusca> {
  "use cache";
  cacheTag("acervo");

  const filtros = { busca, categoria };
  const primeira = await listarAcervo(filtros);
  if (!primeira.itens.length) {
    cacheLife("minutes");
    return { total: 0 };
  }

  if (busca) {
    const ultima =
      primeira.totalPaginas > 1 ? await listarAcervo({ ...filtros, pagina: primeira.totalPaginas }) : primeira;
    cacheLife("hours");
    return { total: (primeira.totalPaginas - 1) * OBRAS_POR_PAGINA + ultima.itens.length };
  }

  const obras = await todasAsPaginas(filtros, primeira);
  const anoAtual = new Date().getFullYear();
  const anos = obras.flatMap((obra) => (obra.ano && obra.ano <= anoAtual ? [obra.ano] : []));
  cacheLife("hours");
  return { total: obras.length, anoMaisAntigo: anos.length ? Math.min(...anos) : undefined };
}

function intercalarCategorias(obras: Obra[]) {
  const grupos = new Map<string, Obra[]>();
  for (const obra of obras) {
    const chave = obra.categoria?.id ?? "";
    grupos.set(chave, [...(grupos.get(chave) ?? []), obra]);
  }
  return [...grupos.values()]
    .flatMap((grupo, ordem) => grupo.map((obra, indice) => ({ obra, ordem, posicao: indice / grupo.length })))
    .sort((a, b) => a.posicao - b.posicao || a.ordem - b.ordem)
    .map(({ obra }) => obra);
}

async function acervoIntercalado(): Promise<Obra[]> {
  "use cache";
  cacheTag("acervo");

  const primeira = await listarAcervo();
  if (!primeira.itens.length) {
    cacheLife("minutes");
    return [];
  }
  const obras = await todasAsPaginas({}, primeira);
  cacheLife("hours");
  return intercalarCategorias(obras);
}

export async function obrasDoAcervo(filtros: FiltrosAcervo = {}): Promise<PaginaAcervo> {
  if (filtros.busca || filtros.categoria) return listarAcervo(filtros);

  const obras = await acervoIntercalado();
  if (!obras.length) return listarAcervo(filtros);
  const totalPaginas = Math.max(1, Math.ceil(obras.length / OBRAS_POR_PAGINA));
  const pagina = Math.min(filtros.pagina ?? 1, totalPaginas);
  const inicio = (pagina - 1) * OBRAS_POR_PAGINA;
  return { itens: obras.slice(inicio, inicio + OBRAS_POR_PAGINA), pagina, totalPaginas };
}

export async function sugerirObras(busca: string): Promise<Sugestao[]> {
  const termo = busca.trim();
  if (termo.length < 2) return [];
  const { itens } = await listarAcervo({ busca: termo });
  return itens.slice(0, SUGESTOES).map((obra) => ({ titulo: obra.tituloCompleto, href: `/acervo/${obra.slug}` }));
}
