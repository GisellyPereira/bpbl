import { criarSlug, semCaixaAlta } from "@/lib/texto";
import { categoriaDaApi } from "./categorias";
import type { Obra } from "./tipos";

export type ObraApi = {
  id: string | number;
  categoria_id: string | number;
  categoria_nome?: string | null;
  titulo: string;
  descricao?: string | null;
  autor?: string | null;
  ano?: number | null;
  tamanho_bytes?: number | null;
  pdf_url: string;
  criada_em: string;
  atualizada_em?: string | null;
};

const ANO = /\b(1[5-9]\d{2}|20\d{2})\b/;
const ANO_NO_FIM = /\s*[-–—,]\s*(1[5-9]\d{2}|20\d{2})\.?\s*$/;
const CARACTERES_PROIBIDOS_EM_ARQUIVO = /[\\/:*?"<>|]+/g;

function textoOpcional(valor: string | null | undefined) {
  const texto = valor?.trim();
  return texto ? texto : undefined;
}

export function deObraApi(dto: ObraApi, urlCompleta: (caminho: string) => string | undefined): Obra {
  const tituloCompleto = semCaixaAlta(dto.titulo.trim());
  const titulo = tituloCompleto.replace(ANO_NO_FIM, "").trim() || tituloCompleto;
  const descricao = textoOpcional(dto.descricao);

  return {
    id: String(dto.id),
    slug: criarSlug(dto.id, titulo),
    titulo,
    tituloCompleto,
    ano: dto.ano ?? (Number(tituloCompleto.match(ANO)?.[1]) || undefined),
    descricao: descricao && descricao.toLowerCase() !== tituloCompleto.toLowerCase() ? descricao : undefined,
    autor: textoOpcional(dto.autor),
    categoria: dto.categoria_id ? categoriaDaApi({ id: String(dto.categoria_id), nome: dto.categoria_nome ?? "" }) : undefined,
    tamanhoBytes: dto.tamanho_bytes ?? undefined,
    pdf: urlCompleta(dto.pdf_url) ?? dto.pdf_url,
    nomeArquivo: `${tituloCompleto.replace(CARACTERES_PROIBIDOS_EM_ARQUIVO, "").slice(0, 120).trim()}.pdf`,
    cadastradaEm: dto.criada_em.slice(0, 10),
  };
}
