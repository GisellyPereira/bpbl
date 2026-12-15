import type { Categoria } from "./tipos";

export const CATEGORIAS: Categoria[] = [
  { id: "01a23e83-c487-720f-8895-53fe02890608", slug: "obras-raras", nome: "Obras raras", nomeCurto: "Obras raras" },
  { id: "01a23e83-c42a-72e5-8325-0e53163b885a", slug: "jornais", nome: "Jornais", nomeCurto: "Jornais" },
  {
    id: "01a23e83-c449-71d2-bc76-fd8b09753ab3",
    slug: "manuscritos",
    nome: "Manuscritos, mensagens e falas de autoridades", nomeCurto: "Manuscritos",
  },
  { id: "01a23e83-c477-7233-b723-cbf8db73c77b", slug: "revistas", nome: "Revistas", nomeCurto: "Revistas" },
  {
    id: "01a23e83-c458-720b-a4d9-810b009ab41e",
    slug: "leis-e-decretos",
    nome: "Coleção de Leis e Decretos do Maranhão", nomeCurto: "Leis e Decretos",
  },
  {
    id: "01a23e83-c439-72ae-befa-e94b54a38ea0",
    slug: "leis-da-provincia",
    nome: "Coleção de Leis, Decretos e Resoluções da Província do Maranhão", nomeCurto: "Leis da Província",
  },
  {
    id: "01a23e83-c468-73bb-bbb1-0f9ce2a8c772",
    slug: "regulamentos",
    nome: "Coleção de Regulamentos do Maranhão", nomeCurto: "Regulamentos",
  },
];

export function categoriaPorId(id: string) {
  return CATEGORIAS.find((categoria) => categoria.id === id);
}

export function categoriaPorSlug(slug: string | undefined) {
  return slug ? CATEGORIAS.find((categoria) => categoria.slug === slug) : undefined;
}
