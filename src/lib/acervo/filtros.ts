import { categoriaPorSlug } from "./categorias";
import type { FiltrosAcervo } from "./tipos";

type ParametrosDaUrl = Record<string, string | string[] | undefined>;

const primeiro = (valor: string | string[] | undefined) => (Array.isArray(valor) ? valor[0] : valor);

export function filtrosDaUrl(parametros: ParametrosDaUrl): FiltrosAcervo {
  const pagina = Number(primeiro(parametros.pagina));
  return {
    busca: primeiro(parametros.q)?.trim().slice(0, 255) || undefined,
    categoria: categoriaPorSlug(primeiro(parametros.categoria))?.slug,
    pagina: Number.isInteger(pagina) && pagina > 0 ? pagina : 1,
  };
}
