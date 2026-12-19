export const INTRODUCAO_ACESSIBILIDADE =
  "Segunda biblioteca pública mais antiga do Brasil, a Benedito Leite é referência em promoção da leitura, preservação de acervos e acessibilidade arquitetônica, atitudinal e bibliográfica. As ações vão além do acesso físico: o objetivo é democratizar a informação e tornar serviços e acervos acessíveis para todos. O projeto foi desenvolvido pelo Ministério da Cultura e pelo Sistema Nacional de Bibliotecas Públicas e executado pela OSCIP Mais Diferenças. O resultado reuniu ações inclusivas, infraestrutura, dedicação da equipe e apoio governamental, com a leitura e a informação como política pública de Estado.";

export const EIXOS = [
  { numero: "I.", nome: "Física", ancora: "fisica", cor: "border-livro-verde" },
  { numero: "II.", nome: "Comunicacional", ancora: "comunicacional", cor: "border-livro-azul" },
  { numero: "III.", nome: "Bibliográfica", ancora: "bibliografica", cor: "border-vinho" },
] as const;

export const FORMACAO = {
  cursos: [
    "Curso de Libras Básico Instrumental.",
    "Princípios de políticas e programas de livro e leitura acessíveis e inclusivos.",
    "Políticas públicas de livro e leitura para todos: gestão, implementação e boas práticas.",
    "Sessões de cinema com recursos de acessibilidade: Mutum e Hoje Eu Quero Voltar Sozinho.",
    "Oficina de estratégias para desenvolver recursos acessíveis e inclusivos para atender pessoas com diferentes deficiências.",
    "Mediação de leitura com recursos acessíveis.",
    "Treinamento em tecnologia assistiva.",
  ],
  instituicoes:
    "As formações atenderam à equipe da Biblioteca e foram estendidas à Casa de Cultura Josué Montello, ao Museu Histórico e Artístico do Maranhão, à Escola de Música, à Biblioteca Pública Municipal de São Luís, às redes de bibliotecas comunitárias Ler Pra Valer e Terra das Palmeiras e à Supervisão de Bibliotecas Escolares da SEDUC.",
};

export type ItemContado = { quantidade: number; nome: string };

export const KIT_COMUNIDADE: ItemContado[] = [
  { quantidade: 1, nome: "Impressora braille" },
  { quantidade: 1, nome: "Scanner de voz" },
  { quantidade: 1, nome: "Linha braille" },
  { quantidade: 1, nome: "Lupa eletrônica" },
  { quantidade: 1, nome: "Teclado colmeia" },
  { quantidade: 1, nome: "Acionador de pressão" },
  { quantidade: 2, nome: "Notebooks" },
  { quantidade: 2, nome: "Tablets" },
];

export const CIRCULACAO = [
  {
    titulo: "Entrada e localização",
    texto:
      "Praça do Panteon, Centro, São Luís–MA. A entrada principal dá acesso às dependências. Pessoas com deficiência ou mobilidade reduzida podem usar o acesso alternativo.",
  },
  {
    titulo: "Elevador e plataforma",
    texto:
      "Elevador de passageiros em funcionamento, de uso preferencial para pessoas idosas e com mobilidade reduzida. A plataforma permite acesso com autonomia. Ambos têm manutenção periódica.",
  },
  {
    titulo: "Banheiros acessíveis",
    texto:
      "Banheiros com torneira de pressão, vaso e barra de apoio conforme a NBR 9050, além de acionador de emergência.",
  },
  {
    titulo: "Sinalização acessível",
    texto:
      "As placas já instaladas usam tinta, Libras e braille. A página oficial informa a altura como “0,90 cm”; confirme a medida com a Biblioteca.",
  },
  {
    titulo: "Piso tátil e rampas",
    texto:
      "Piso direcional e de alerta na área externa, entradas, início e fim das escadas, elevador, plataforma, caminho até o Setor Braille (1º piso do anexo) e palcos. Os palcos do Setor Infantil e do Auditório também têm rampas.",
  },
  {
    titulo: "Sala e cães de assistência",
    texto:
      "Sala climatizada para até 50 pessoas. Cães-guia e de assistência são bem-vindos; não é permitida a entrada de outros animais.",
  },
];

export const APOIO_AO_PUBLICO = [
  "Intérpretes de Libras em eventos com mais de 50 pessoas. Para atendimento no dia a dia, consulte a Biblioteca.",
  "Aplicativos de acessibilidade, como o Hand Talk, nos tablets dos balcões de atendimento.",
  "Impressão em braille para pessoas com deficiência visual e gravação de livros falados com scanner de voz.",
  "Três computadores e dois notebooks com sintetizadores de voz para pesquisas e acesso à internet.",
];

export const ATIVIDADES_INCLUSIVAS = [
  "Sessões periódicas de cinema com recursos de acessibilidade.",
  "Atividades com livros, jogos e brinquedos acessíveis.",
  "Contato com equipamentos de tecnologia assistiva para crianças, jovens e adultos, com ou sem deficiência.",
  "Diretrizes para o portal: contraste adequado, navegação por teclado, textos alternativos e respeito à preferência por menos movimento.",
];

export const NUMEROS_DO_ACERVO = [
  { numero: "1.046", rotulo: "Títulos em braille e ampliados" },
  { numero: "2.820", rotulo: "Exemplares em braille e ampliados" },
  { numero: "844", rotulo: "Audiolivros" },
  { numero: "42", rotulo: "Filmes com recursos de acessibilidade" },
  { numero: "29", rotulo: "Livros em Libras" },
];

export const LISTAS_DO_ACERVO: { titulo: string; itens: ItemContado[] }[] = [
  {
    titulo: "Tecnologia assistiva",
    itens: [
      { quantidade: 1, nome: "Impressora braille" },
      { quantidade: 1, nome: "Scanner de voz" },
      { quantidade: 1, nome: "Linha braille" },
      { quantidade: 1, nome: "Lupa eletrônica" },
      { quantidade: 1, nome: "Teclado colmeia" },
      { quantidade: 1, nome: "Acionador de pressão" },
      { quantidade: 3, nome: "Computadores com sintetizador de voz" },
      { quantidade: 2, nome: "Notebooks com sintetizador de voz" },
      { quantidade: 2, nome: "Tablets com aplicativos de acessibilidade" },
      { quantidade: 1, nome: "Fone de ouvido" },
    ],
  },
  {
    titulo: "Leitura e mobilidade",
    itens: [
      { quantidade: 2, nome: "Bengalas" },
      { quantidade: 13, nome: "Regletes" },
      { quantidade: 6, nome: "Punções" },
      { quantidade: 5, nome: "Sorobans" },
      { quantidade: 1, nome: "Máquina Perkins" },
      { quantidade: 1, nome: "Alfabeto braille" },
      { quantidade: 1, nome: "Dominó braille" },
      { quantidade: 1, nome: "Dominó de alfabetização em Libras" },
      { quantidade: 1, nome: "Unidunitê para ensino de números" },
      { quantidade: 1, nome: "Globo adaptado" },
    ],
  },
  {
    titulo: "Jogos e brincadeiras",
    itens: [
      { quantidade: 1, nome: "Teatro de fantoches em tecido" },
      { quantidade: 10, nome: "Fantoches em tecido" },
      { quantidade: 1, nome: "Bolinha com adaptador" },
      { quantidade: 1, nome: "Jogo da velha acessível" },
      { quantidade: 1, nome: "Batalha naval acessível" },
      { quantidade: 1, nome: "Dominó em relevo" },
      { quantidade: 2, nome: "Pares de dados em relevo" },
      { quantidade: 1, nome: "Jogo de damas acessível" },
    ],
  },
];
