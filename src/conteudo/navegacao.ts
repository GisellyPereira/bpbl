export type ItemNavegacao = {
  rotulo: string;
  href: string;
};

export const NAVEGACAO_PRINCIPAL: ItemNavegacao[] = [
  { rotulo: "Início", href: "/" },
  { rotulo: "A Biblioteca", href: "/a-biblioteca" },
  { rotulo: "Serviços", href: "/servicos" },
  { rotulo: "Notícias", href: "/noticias" },
  { rotulo: "Galeria", href: "/galeria" },
  { rotulo: "Acervo", href: "/acervo" },
  { rotulo: "Contatos", href: "/contatos" },
  { rotulo: "Acessibilidade", href: "/acessibilidade" },
];

export const NAVEGACAO_RODAPE: ItemNavegacao[] = [
  { rotulo: "A Biblioteca", href: "/a-biblioteca" },
  { rotulo: "Visitação", href: "/visitacao" },
  { rotulo: "Notícias", href: "/noticias" },
  { rotulo: "Galeria", href: "/galeria" },
  { rotulo: "Acervo Digital", href: "/acervo" },
];

export const LINKS_INSTITUCIONAIS: ItemNavegacao[] = [
  { rotulo: "Domínio Público", href: "http://www.dominiopublico.gov.br" },
  { rotulo: "MEC Livros", href: "https://meclivros.mec.gov.br" },
  { rotulo: "Acessibilidade", href: "/acessibilidade" },
];
