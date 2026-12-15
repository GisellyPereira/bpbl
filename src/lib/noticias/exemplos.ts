import type { Aquisicao, Categoria, Imagem, Noticia } from "./tipos";

const PROGRAMACAO: Categoria = { slug: "programacao", nome: "Programação" };
const OFICINA: Categoria = { slug: "oficina", nome: "Oficina e sarau" };
const COMUNICADO: Categoria = { slug: "comunicado", nome: "Comunicado" };
const AVISO: Categoria = { slug: "aviso", nome: "Aviso" };
const AQUISICOES: Categoria = { slug: "novas-aquisicoes", nome: "Novas aquisições" };
const EXPOSICAO: Categoria = { slug: "exposicao", nome: "Exposição" };

const FOTO_OFICINA: Imagem = {
  src: "/imagens/galeria/oficina-jornais.png",
  alt: "Equipe e participantes posam diante de um painel com a palavra Jornais",
  largura: 2048,
  altura: 1638,
};
const FOTO_ANIVERSARIO: Imagem = {
  src: "/imagens/galeria/aniversario-195-anos.png",
  alt: "Duas mulheres ao lado do bolo de aniversário de 195 anos da Biblioteca",
  largura: 1639,
  altura: 2048,
};
const FOTO_APRESENTACAO: Imagem = {
  src: "/imagens/galeria/apresentacao-cultural.png",
  alt: "Apresentação cultural com cocares coloridos",
  largura: 2048,
  altura: 1639,
};
const FOTO_PLATEIA: Imagem = {
  src: "/imagens/galeria/plateia-cerimonia.png",
  alt: "Plateia com faixas amarelas acompanha uma cerimônia no auditório",
  largura: 2048,
  altura: 1640,
};
const FOTO_DANCA: Imagem = {
  src: "/imagens/galeria/danca-tradicional.png",
  alt: "Dançarina com saia florida em apresentação de dança tradicional",
  largura: 2048,
  altura: 1639,
};

export const NOTICIAS_EXEMPLO: Noticia[] = [
  {
    slug: "novas-aquisicoes-de-novembro",
    categoria: AQUISICOES,
    titulo: "Novas aquisições de *novembro*",
    resumo: "A lista dos livros que entraram no acervo em novembro. Todos já podem ser consultados.",
    data: "2026-12-02",
    imagem: FOTO_PLATEIA,
    corpo: [
      "Todo mês, a Biblioteca Pública Benedito Leite publica a lista dos livros que entraram no acervo. Os títulos de novembro já estão catalogados e podem ser consultados nos salões de leitura.",
      "A lista reúne obras de literatura, títulos infantojuvenis, estudos de história do Maranhão e publicações de outras áreas do conhecimento. Para saber se um livro está disponível, pesquise no [Acervo Digital](/acervo) ou fale com a equipe de atendimento.",
    ],
  },
  {
    slug: "fechada-20-de-novembro",
    categoria: COMUNICADO,
    titulo: "Comunicado: fechada no dia 20 de novembro",
    resumo: "Feriado nacional do Dia da Consciência Negra. Atividades retomadas na segunda-feira, 23.",
    data: "2026-11-19",
    imagem: FOTO_OFICINA,
    corpo: [
      "A Biblioteca Pública Benedito Leite não abre na sexta-feira, 20 de novembro, feriado nacional do Dia da Consciência Negra.",
      "O atendimento ao público e as atividades programadas são retomados na segunda-feira, 23 de novembro, no horário de costume.",
    ],
  },
  {
    slug: "terca-do-cordel",
    categoria: OFICINA,
    titulo: "Terça do Cordel: a poesia popular tem encontro marcado na BPBL",
    resumo:
      "Oficina e sarau com Goreth Pereira e Rômulo Reis, no dia 24 de novembro, às 15h. Escolas e grupos agendam por e-mail.",
    chamada:
      "Tem rima, tem verso, tem história para contar. No dia 24 de novembro, às 15h, a Biblioteca abre as portas para mais uma tarde dedicada à [literatura de cordel](/acervo?q=cordel), com oficina e sarau de Goreth Pereira e Rômulo Reis.",
    data: "2026-11-18",
    imagem: FOTO_OFICINA,
    cartaz: { ...FOTO_OFICINA, legenda: "Cartaz publicado pela Biblioteca" },
    destaque: true,
    corpo: [
      "Tem rima, tem verso, tem história para contar. No dia 24 de novembro, às 15h, a Biblioteca Pública Benedito Leite abre as portas para mais uma tarde dedicada à literatura de cordel.",
      "A programação tem oficina e sarau com os cordelistas Goreth Pereira e Rômulo Reis, que apresentam a métrica, a rima e a xilogravura dos folhetos e convidam o público a declamar.",
      "A atividade é gratuita. Escolas e grupos devem agendar a participação pelo e-mail da Biblioteca.",
    ],
  },
  {
    slug: "dia-nacional-do-livro",
    categoria: PROGRAMACAO,
    titulo:
      "Biblioteca Pública Benedito Leite celebra o Dia Nacional do Livro com *Troca-troca Literário*",
    resumo: "A cada livro entregue, o participante leva outro para casa.",
    data: "2026-10-27",
    imagem: FOTO_OFICINA,
    cartaz: { ...FOTO_OFICINA, legenda: "Cartaz publicado pela Biblioteca" },
    corpo: [
      "A Biblioteca Pública Benedito Leite, equipamento cultural vinculado à Secretaria de Estado da Cultura do Maranhão (SECMA), realiza, na próxima quinta-feira, 29 de outubro, Dia Nacional do Livro, das 9h às 18h, mais uma edição do Troca-Troca Literário. A iniciativa é gratuita, aberta ao público e tem como objetivo incentivar a leitura, promover a circulação de livros e ampliar o acesso à literatura e ao conhecimento.",
      "Durante o evento, os participantes poderão trocar livros que já leram por outros títulos, renovando suas bibliotecas pessoais e proporcionando novas oportunidades de leitura.",
      "Serão aceitos livros de literatura infantil, juvenil e adulta, além de publicações de outras áreas do conhecimento. As obras deverão estar em bom estado de conservação, com páginas completas e legíveis.",
      "Não serão aceitos livros rasgados, mofados ou danificados, apostilas, revistas, fotocópias e livros didáticos. Também não serão permitidas obras que apresentem carimbos, etiquetas ou outras marcas de identificação patrimonial de bibliotecas ou instituições.",
      "Todos os exemplares passarão por avaliação da equipe organizadora antes da troca. As trocas serão definitivas e estarão condicionadas à disponibilidade de livros. Não será permitida a comercialização de obras durante o evento.",
      "Mais do que uma oportunidade de renovar as estantes, o Troca-Troca Literário busca estimular o compartilhamento, o consumo consciente e a valorização do livro como instrumento de educação, cultura e transformação social.",
      "A ação integra as iniciativas de incentivo à leitura desenvolvidas pela Biblioteca Pública Benedito Leite, reafirmando seu compromisso com a democratização do acesso ao livro, à leitura, à informação e à cultura.",
    ],
  },
  {
    slug: "troca-troca-literario-resumo",
    categoria: PROGRAMACAO,
    titulo: "Troca-troca Literário volta no Dia Nacional do Livro",
    resumo: "Leve um livro em bom estado e escolha outro para levar para casa. A entrada é gratuita.",
    data: "2026-10-20",
    imagem: FOTO_DANCA,
    cartaz: { ...FOTO_DANCA, legenda: "Cartaz publicado pela Biblioteca" },
    corpo: [
      "A Biblioteca Pública Benedito Leite realiza mais uma edição do Troca-Troca Literário no Dia Nacional do Livro, 29 de outubro, das 9h às 18h. A iniciativa é gratuita e aberta ao público.",
      "Os participantes poderão trocar livros em bom estado por outros títulos. A ação incentiva a leitura e ajuda a ampliar o acesso à literatura.",
    ],
  },
  {
    slug: "novas-aquisicoes-de-outubro",
    categoria: AQUISICOES,
    titulo: "Novas aquisições de *outubro*",
    resumo: "A lista dos livros que entraram no acervo em outubro.",
    data: "2026-11-09",
    imagem: FOTO_PLATEIA,
    corpo: [
      "Os livros que entraram no acervo em outubro já estão catalogados e disponíveis para consulta nos salões de leitura.",
    ],
  },
  {
    slug: "contacao-de-historias",
    categoria: PROGRAMACAO,
    titulo: "Contação de histórias na Biblioteca Infantil",
    resumo: "Sessões aos sábados pela manhã, com entrada pela Av. Silva Maia. Crianças acompanhadas de um adulto.",
    data: "2026-10-10",
    imagem: FOTO_APRESENTACAO,
    corpo: [
      "A Biblioteca Infantil, no anexo da Biblioteca Pública Benedito Leite, recebe sessões de contação de histórias aos sábados pela manhã.",
      "A entrada é pela Av. Silva Maia. Crianças devem estar acompanhadas de um adulto responsável.",
    ],
  },
  {
    slug: "jornais-do-imperio",
    categoria: EXPOSICAO,
    titulo: "Exposição reúne jornais maranhenses do Império",
    resumo: "Páginas do *Conciliador do Maranhão* e de outras folhas do século XIX ficam em exposição no saguão.",
    data: "2026-09-22",
    imagem: FOTO_OFICINA,
    corpo: [
      "Páginas do *Conciliador do Maranhão*, o primeiro jornal da província, e de outras folhas do século XIX ficam em exposição no saguão da Biblioteca.",
      "As edições originais fazem parte da coleção de jornais maranhenses, a mais completa do Estado. Versões digitalizadas podem ser consultadas no [Acervo Digital](/acervo).",
    ],
  },
  {
    slug: "novas-aquisicoes-de-agosto",
    categoria: AQUISICOES,
    titulo: "Novas aquisições de *agosto*",
    resumo: "A lista dos livros que entraram no acervo em agosto.",
    data: "2026-09-02",
    imagem: FOTO_PLATEIA,
    corpo: ["Os livros que entraram no acervo em agosto já podem ser consultados nos salões de leitura."],
  },
  {
    slug: "horario-de-setembro",
    categoria: AVISO,
    titulo: "Atendimento em horário especial no dia 7 de setembro",
    resumo: "No feriado da Independência, a Biblioteca não abre. O atendimento volta no dia seguinte.",
    data: "2026-09-01",
    imagem: FOTO_OFICINA,
    corpo: [
      "No feriado de 7 de setembro, a Biblioteca Pública Benedito Leite não abre ao público. O atendimento é retomado no dia seguinte, no horário de costume.",
    ],
  },
  {
    slug: "novas-aquisicoes-de-julho",
    categoria: AQUISICOES,
    titulo: "Novas aquisições de *julho*",
    resumo: "A lista dos livros que entraram no acervo em julho.",
    data: "2026-08-24",
    imagem: FOTO_PLATEIA,
    corpo: ["Os livros que entraram no acervo em julho já podem ser consultados nos salões de leitura."],
  },
  {
    slug: "aniversario-195-anos",
    categoria: PROGRAMACAO,
    titulo: "Biblioteca comemora 195 anos de abertura ao público",
    resumo: "Programação especial lembra a abertura da Biblioteca, em 3 de maio de 1831, no Convento do Carmo.",
    data: "2026-05-03",
    imagem: FOTO_ANIVERSARIO,
    cartaz: { ...FOTO_ANIVERSARIO, legenda: "Comemoração dos 195 anos" },
    corpo: [
      "A Biblioteca Pública Benedito Leite completa 195 anos de abertura ao público. A instituição recebeu os primeiros leitores em 3 de maio de 1831, no pavimento superior do Convento do Carmo, em São Luís.",
      "A data é lembrada com uma programação especial, com apresentações culturais e visitas guiadas pelo prédio da Praça do Panteon.",
    ],
  },
];

export const AQUISICOES_EXEMPLO: Aquisicao[] = [
  { slug: "novas-aquisicoes-de-novembro", mes: "novembro", publicadaEm: "2026-12-02" },
  { slug: "novas-aquisicoes-de-outubro", mes: "outubro", publicadaEm: "2026-11-09" },
  { slug: "novas-aquisicoes-de-agosto", mes: "agosto", publicadaEm: "2026-09-02" },
  { slug: "novas-aquisicoes-de-julho", mes: "julho", publicadaEm: "2026-08-24" },
];
