import { semCaixaAlta } from "@/lib/texto";
import type { Categoria } from "./tipos";

export type CategoriaApi = {
  id: string;
  nome: string;
};

function slugDoNome(nome: string) {
  return nome
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function categoriaDaApi({ id, nome }: CategoriaApi): Categoria {
  const legivel = semCaixaAlta(nome.trim()) || "Sem nome";
  return { id, slug: slugDoNome(legivel) || id, nome: legivel };
}
