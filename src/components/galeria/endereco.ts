import type { FiltrosGaleria } from "@/lib/galeria";

export function enderecoDaGaleria({ busca, ano, pagina }: Partial<FiltrosGaleria>, ancora = "") {
  const parametros = new URLSearchParams();
  const termo = busca?.trim();
  if (termo) parametros.set("q", termo);
  if (ano) parametros.set("ano", String(ano));
  if (pagina && pagina > 1) parametros.set("pagina", String(pagina));
  const consulta = parametros.toString();
  return `/galeria${consulta ? `?${consulta}` : ""}${ancora}`;
}
