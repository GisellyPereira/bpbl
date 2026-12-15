export type Imagem = {
  src: string;
  alt: string;
  largura: number;
  altura: number;
};

export type Categoria = {
  slug: string;
  nome: string;
};

export type Anexo = {
  url: string;
  nome: string;
};

export type Noticia = {
  slug: string;
  categoria: Categoria;
  titulo: string;
  resumo: string;
  chamada?: string;
  data: string;
  imagem?: Imagem;
  cartaz?: Imagem & { legenda?: string };
  corpo: string[];
  anexos?: Anexo[];
  destaque?: boolean;
};

export type Aquisicao = {
  slug: string;
  mes: string;
  publicadaEm: string;
};

export type Pagina<T> = {
  itens: T[];
  pagina: number;
  totalPaginas: number;
  total: number;
};
