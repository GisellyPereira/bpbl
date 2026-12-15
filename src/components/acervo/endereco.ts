import type { FiltrosAcervo } from "@/lib/acervo";

export function enderecoDoAcervo({ busca, categoria, pagina }: FiltrosAcervo, ancora = "") {
  const parametros = new URLSearchParams();
  const termo = busca?.trim();
  if (termo) parametros.set("q", termo);
  if (categoria) parametros.set("categoria", categoria);
  if (pagina && pagina > 1) parametros.set("pagina", String(pagina));
  const consulta = parametros.toString();
  return `/acervo${consulta ? `?${consulta}` : ""}${ancora}`;
}
