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
  { rotulo: "Serviços", href: "/servicos" },
  { rotulo: "Notícias", href: "/noticias" },
  { rotulo: "Galeria", href: "/galeria" },
  { rotulo: "Acervo Digital", href: "/acervo" },
  { rotulo: "Contatos", href: "/contatos" },
  { rotulo: "Acessibilidade", href: "/acessibilidade" },
];

export const BIBLIOTECAS_DIGITAIS: ItemNavegacao[] = [
  { rotulo: "Domínio Público", href: "https://www.dominiopublico.gov.br/pesquisa/PesquisaObraForm.jsp" },
  { rotulo: "MEC Livros", href: "https://meclivros.mec.gov.br/" },
];
