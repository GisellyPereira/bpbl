import { cacheLife, cacheTag } from "next/cache";
import { apiConfigurada, buscarNaApi, desembrulhar, urlCompleta } from "@/lib/api/cliente";
import { semCaixaAlta } from "@/lib/texto";

export type Diretor = {
  id: string;
  numero: number;
  nome: string;
  data: string;
  foto?: string;
};

type DiretorApi = {
  id: string | number;
  numero?: number | null;
  nome: string;
  data_exibicao?: string | null;
  data?: string | null;
  foto?: string | null;
};

type ListaApi = {
  diretores?: DiretorApi[];
  total_paginas?: number;
};

const POR_PAGINA_DA_API = 100;

function deDiretorApi(dto: DiretorApi): Diretor {
  return {
    id: String(dto.id),
    numero: dto.numero ?? 0,
    nome: semCaixaAlta(dto.nome.trim()),
    data: dto.data_exibicao?.trim() || "s/d",
    foto: urlCompleta(dto.foto),
  };
}

async function paginaDaApi(pagina: number) {
  const parametros = new URLSearchParams({
    pagina: String(pagina),
    por_pagina: String(POR_PAGINA_DA_API),
    ordem: "mandato_desc",
  });
  return desembrulhar<ListaApi>(await buscarNaApi(`/api/v1/diretores?${parametros}`));
}

export async function listarDiretores(): Promise<Diretor[]> {
  "use cache";
  cacheTag("diretores");

  if (!apiConfigurada) {
    cacheLife("hours");
    return [];
  }

  try {
    const primeira = await paginaDaApi(1);
    const restantes = Array.from({ length: Math.max(0, (primeira?.total_paginas ?? 1) - 1) }, (_, i) => i + 2);
    const outras = await Promise.all(restantes.map(paginaDaApi));
    cacheLife("hours");
    return [primeira, ...outras].flatMap((pagina) => (pagina?.diretores ?? []).map(deDiretorApi));
  } catch (erro) {
    console.error("[diretores] Falha ao buscar /api/v1/diretores:", erro);
    cacheLife("minutes");
    return [];
  }
}
