import { cacheLife, cacheTag } from "next/cache";
import { apiConfigurada, buscarNaApi, urlCompleta } from "@/lib/api/cliente";
import { idDoSlug } from "@/lib/texto";
import { deNoticiaApi, estaPublicada, listaDeNoticiasApi } from "./adaptador";
import type { Aquisicao, Noticia, Pagina } from "./tipos";

export const NOTICIAS_POR_PAGINA = 8;

function paginar<T>(itens: T[], pagina: number, porPagina: number): Pagina<T> {
  const totalPaginas = Math.max(1, Math.ceil(itens.length / porPagina));
  const inicio = (pagina - 1) * porPagina;
  return {
    itens: itens.slice(inicio, inicio + porPagina),
    pagina,
    totalPaginas,
    total: itens.length,
  };
}

async function todasAsNoticias(): Promise<Noticia[]> {
  "use cache";
  cacheTag("noticias");

  if (!apiConfigurada) {
    cacheLife("minutes");
    return [];
  }

  try {
    const resposta = await buscarNaApi<unknown>("/api/v1/noticias");
    const noticias = listaDeNoticiasApi(resposta)
      .filter(estaPublicada)
      .map((dto) => deNoticiaApi(dto, urlCompleta));
    cacheLife("hours");
    return noticias;
  } catch (erro) {
    console.error("[noticias] Falha ao buscar /api/v1/noticias:", erro);
    cacheLife("minutes");
    return [];
  }
}

export async function listarNoticias(
  pagina = 1,
  porPagina = NOTICIAS_POR_PAGINA,
): Promise<Pagina<Noticia>> {
  return paginar(await todasAsNoticias(), pagina, porPagina);
}

export async function buscarDestaque(): Promise<Noticia | null> {
  const noticias = await todasAsNoticias();
  return noticias.find((noticia) => noticia.destaque) ?? noticias[0] ?? null;
}

export async function buscarNoticia(slug: string): Promise<Noticia | null> {
  const noticias = await todasAsNoticias();
  const id = idDoSlug(slug);
  return noticias.find((noticia) => idDoSlug(noticia.slug) === id) ?? null;
}

export async function listarRelacionadas(slug: string, limite = 3): Promise<Noticia[]> {
  const noticias = await todasAsNoticias();
  return noticias.filter((noticia) => noticia.slug !== slug).slice(0, limite);
}

export async function listarSlugs(): Promise<string[]> {
  return (await todasAsNoticias()).map((noticia) => noticia.slug);
}

const MESES = [
  "janeiro",
  "fevereiro",
  "março",
  "abril",
  "maio",
  "junho",
  "julho",
  "agosto",
  "setembro",
  "outubro",
  "novembro",
  "dezembro",
];

function mesCitado(noticia: Noticia) {
  const citado = noticia.corpo.join(" ").match(/m[eê]s de ([a-zç]+)/i)?.[1].toLowerCase();
  return citado && MESES.includes(citado) ? citado : null;
}

export async function listarAquisicoes(limite = 5): Promise<Aquisicao[]> {
  const noticias = await todasAsNoticias();
  return noticias
    .filter((noticia) => /novas aquisi[çc][õo]es/i.test(noticia.titulo) && noticia.anexos?.length)
    .flatMap((noticia) => {
      const mes = mesCitado(noticia);
      return mes ? [{ slug: noticia.slug, mes, publicadaEm: noticia.data }] : [];
    })
    .slice(0, limite);
}
