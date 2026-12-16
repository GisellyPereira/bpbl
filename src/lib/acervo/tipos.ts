export type Categoria = {
  id: string;
  slug: string;
  nome: string;
};

export type Obra = {
  id: string;
  slug: string;
  titulo: string;
  tituloCompleto: string;
  ano?: number;
  descricao?: string;
  autor?: string;
  categoria?: Categoria;
  tamanhoBytes?: number;
  pdf: string;
  nomeArquivo: string;
  cadastradaEm: string;
};

export type FiltrosAcervo = {
  pagina?: number;
  busca?: string;
  categoria?: string;
};

export type PaginaAcervo = {
  itens: Obra[];
  pagina: number;
  totalPaginas: number;
};

export type NumerosDaBusca = {
  total: number;
  anoMaisAntigo?: number;
};

export type Sugestao = {
  titulo: string;
  href: string;
};
