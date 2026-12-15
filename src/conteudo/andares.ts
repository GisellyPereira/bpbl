export type Andar = {
  piso: string;
  nome: string;
  cor: string;
  texto: "claro" | "escuro";
  largura: number;
  recuo: number;
  descricao?: string;
  anexo?: boolean;
};

export const ANDARES: Andar[] = [
  {
    piso: "3º piso",
    nome: "Auditório",
    cor: "var(--color-livro-azul)",
    texto: "claro",
    largura: 430,
    recuo: 30,
    descricao:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis, nec dapibus nulla feugiat.",
  },
  {
    piso: "2º piso",
    nome: "Pesquisa",
    cor: "var(--color-livro-vinho)",
    texto: "claro",
    largura: 500,
    recuo: 42,
    descricao:
      "Jornais, revistas, obras raras, microfilmes e manuscritos, com atendimento a pesquisadores. Sala Multimídia e Laboratório de Preservação.",
  },
  {
    piso: "1º piso",
    nome: "Leitores",
    cor: "var(--color-livro-verde)",
    texto: "claro",
    largura: 470,
    recuo: 18,
    descricao:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis, nec dapibus nulla feugiat.",
  },
  {
    piso: "Subsolo",
    nome: "Sistema e Telecentro",
    cor: "var(--color-livro-terracota)",
    texto: "claro",
    largura: 520,
    recuo: 0,
    descricao:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis, nec dapibus nulla feugiat.",
  },
  {
    piso: "Anexo · Av. Silva Maia",
    nome: "Infantil e Braille",
    cor: "var(--color-livro-amarelo)",
    texto: "escuro",
    largura: 410,
    recuo: 40,
    anexo: true,
    descricao:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis, nec dapibus nulla feugiat.",
  },
];

export const FONTE_ANDARES =
  'Distribuição conforme a página "Estrutura" do site da BPBL.';
