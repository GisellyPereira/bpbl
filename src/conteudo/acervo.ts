export type Obra = {
  titulo: string;
  categoria: string;
  cor: string;
  texto: "claro" | "escuro";
  lombada: { largura: number; altura: number };
  larguraAberta: number;
  href: string;
};

export const OBRAS_EM_DESTAQUE: Obra[] = [
  { titulo: "O Conciliador do Maranhão", categoria: "Jornal", cor: "var(--color-livro-vinho)", texto: "claro", lombada: { largura: 48, altura: 250 }, larguraAberta: 204, href: "/acervo/d9e8052e-d73d-5120-9071-6ae67b9aa1cc-o-conciliador-do-maranhao" },
  { titulo: "Jornais da Província", categoria: "Imprensa", cor: "var(--color-livro-verde)", texto: "claro", lombada: { largura: 54, altura: 226 }, larguraAberta: 210, href: "/acervo?categoria=jornais" },
  { titulo: "Relatórios de Governo", categoria: "Documentos", cor: "var(--color-livro-creme)", texto: "escuro", lombada: { largura: 60, altura: 262 }, larguraAberta: 216, href: "/acervo?q=Relat%C3%B3rio" },
  { titulo: "A Peste no Maranhão", categoria: "Estudo", cor: "var(--color-livro-mostarda)", texto: "escuro", lombada: { largura: 54, altura: 274 }, larguraAberta: 210, href: "/acervo?q=Peste%20no%20Maranh%C3%A3o" },
  { titulo: "Todo o acervo", categoria: "Todas as obras", cor: "var(--estante-tinta, var(--color-tinta))", texto: "claro", lombada: { largura: 54, altura: 268 }, larguraAberta: 210, href: "/acervo" },
  { titulo: "Peças de Teatro", categoria: "Teatro", cor: "var(--color-livro-azul)", texto: "claro", lombada: { largura: 54, altura: 256 }, larguraAberta: 210, href: "/acervo?q=Teatro" },
  { titulo: "Arthur Azevedo", categoria: "Autor", cor: "var(--color-livro-rosa)", texto: "escuro", lombada: { largura: 60, altura: 222 }, larguraAberta: 216, href: "/acervo?q=Arthur%20Azevedo" },
  { titulo: "Manuscritos", categoria: "Documentos", cor: "var(--color-livro-terracota)", texto: "claro", lombada: { largura: 48, altura: 248 }, larguraAberta: 204, href: "/acervo?categoria=manuscritos-mensagens-e-fala-de-autoridades" },
  { titulo: "Obras Raras", categoria: "Coleção", cor: "var(--color-livro-azul-medio)", texto: "claro", lombada: { largura: 54, altura: 234 }, larguraAberta: 210, href: "/acervo?categoria=obras-raras" },
  { titulo: "Literatura Maranhense", categoria: "Coleção", cor: "var(--color-livro-salvia)", texto: "escuro", lombada: { largura: 60, altura: 254 }, larguraAberta: 216, href: "/acervo?q=Maranhense" },
];

export const OBRA_ABERTA_INICIAL = 4;
