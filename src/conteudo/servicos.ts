import { DOCUMENTOS } from "./documentos";
import { BIBLIOTECA } from "./biblioteca";

const EMAIL_EMPRESTIMO = BIBLIOTECA.contato.email;
const EMAIL_AGENDAMENTO = "informacaoutilitaria.bpbl@gmail.com";

const email = (endereco: string, assunto: string) => `mailto:${endereco}?subject=${encodeURIComponent(assunto)}`;

export const ESTANTE_SERVICOS = [
  { rotulo: "Empréstimo", ancora: "emprestimo", cor: "#6e1f24", texto: "#f6efe2", largura: 38, altura: 150 },
  { rotulo: "Visitas", ancora: "visitas", cor: "#284a3b", texto: "#f6efe2", largura: 38, altura: 130 },
  { rotulo: "Sala de Estudo", ancora: "sala-de-estudo", cor: "#efeae0", texto: "#2a201b", largura: 32, altura: 140 },
  { rotulo: "Acervo raro", ancora: "acervo-raro", cor: "#ddb05a", texto: "#2a201b", largura: 50, altura: 170 },
  { rotulo: "Telecentro", ancora: "telecentro", cor: "#22365a", texto: "#f6efe2", largura: 38, altura: 145 },
  { rotulo: "Infantil", ancora: "infantil", cor: "#e2c2b2", texto: "#2a201b", largura: 40, altura: 128 },
  { rotulo: "Normas", ancora: "normas", cor: "#8a4127", texto: "#f6efe2", largura: 38, altura: 150 },
] as const;

export const EMPRESTIMO = {
  rotulo: "Empréstimo e renovação · 1º piso",
  texto:
    "O empréstimo é para quem tem cadastro ativo, feito no próprio Setor de Empréstimo. Os livros voltam nas mesmas condições em que saíram; a não devolução pode levar ao cancelamento do cadastro.",
  whatsapp: `${BIBLIOTECA.contato.whatsappLink}?text=${encodeURIComponent("Olá! Gostaria de renovar o empréstimo dos meus livros.")}`,
  email: email(EMAIL_EMPRESTIMO, "Renovação de empréstimo"),
  cartao: { livros: "3", prazo: "8 dias", renovacoes: "2" },
} as const;

export const VISITAS = [
  {
    tipo: "Guiada",
    quando: "seg. a sex.",
    titulo: "Visita guiada",
    texto: "No horário de funcionamento, com agendamento pelo e-mail do Serviço de Informação Utilitária.",
    acao: { rotulo: EMAIL_AGENDAMENTO, href: email(EMAIL_AGENDAMENTO, "Agendamento de visita guiada") },
  },
  {
    tipo: "Grupos",
    quando: "sob agendamento",
    titulo: "Escolas, entidades e empresas",
    texto: "Visitas de grupos são sempre agendadas antes, junto à administração da Biblioteca.",
    acao: { rotulo: "Agendar por e-mail", href: email(EMAIL_AGENDAMENTO, "Agendamento de visita em grupo") },
  },
  {
    tipo: "Terças",
    quando: "Biblioteca Infantil",
    titulo: "Terça na Biblioteca",
    texto:
      "Hora do conto, oficinas e filmes para turmas da educação infantil e do fundamental, com até 80 crianças por escola.",
    acao: { rotulo: "(98) 3218-9961, ramal 214", href: "tel:+559832189961" },
  },
] as const;

export const SALA_DE_ESTUDO = {
  rotulo: "Prédio anexo",
  resumo: "Para grupos de 3 a 10 pessoas, com agendamento por e-mail.",
  texto:
    "Quem usa a sala pode entrar com os próprios pertences: basta se identificar na portaria e usar o crachá entregue na chegada.",
  acao: { rotulo: "Agendar a sala", href: email(EMAIL_AGENDAMENTO, "Agendamento da Sala de Estudo em grupo") },
} as const;

export const TELECENTRO = {
  rotulo: "Subsolo",
  resumo: "Computadores de uso público e gratuito, para estudo e consultas pessoais.",
  regras: [
    { termo: "Tempo", descricao: "Meia hora por pessoa, prorrogável se ninguém estiver esperando." },
    {
      termo: "Cadastro",
      descricao: "Documento com foto, CPF, data de nascimento, comprovante de endereço, e-mail e telefone.",
    },
    {
      termo: "Na máquina",
      descricao: "Uma pessoa por computador, com fone próprio. Sem jogos, pendrive ou instalação de programas.",
    },
    { termo: "Crianças", descricao: "Menores de 12 anos, com responsável já cadastrado." },
  ],
} as const;

export const ACERVO_RARO = {
  rotulo: "2º piso · Materiais especiais",
  texto: "Jornais, revistas, 9.670 obras raras, microfilmes e manuscritos, atendidos por bibliotecários da seção.",
  regras: [
    { titulo: "Luvas", texto: "Obrigatórias para manuscritos, obras raras e jornais anteriores a 1990. O pesquisador traz as suas." },
    {
      titulo: "Fotografia",
      texto: "Sem fotocópia; fotos só com câmera ou scanner portátil, sem flash, após análise do bibliotecário.",
    },
    { titulo: "Microfilme", texto: "As leituras são agendadas no balcão do setor." },
    { titulo: "Empréstimo", texto: "Obras deste setor não saem da Biblioteca." },
  ],
  link: { rotulo: "Parte do acervo raro está no Acervo Digital", href: "/acervo?categoria=obras-raras" },
} as const;

export const BIBLIOTECA_INFANTIL = {
  rotulo: "Anexo · Entrada pela Av. Silva Maia",
  texto:
    "Situada no anexo da Biblioteca Pública Benedito Leite, a Viriato Corrêa é o setor destinado a atender crianças e jovens, entre 05 e 16 anos. São mais de 8.000 livros literários e informativos à disposição da comunidade, para leitura local e empréstimo domiciliar.",
  publicos: [
    { chamada: "Horário", destaque: "08:30 às 18:30", unidade: "", nome: "De segunda a sexta" },
    { chamada: "Para leitores de", destaque: "5 a 16", unidade: "anos", nome: "Biblioteca Infantil e Juvenil" },
    { chamada: "Para os pequenos de", destaque: "0 a 4", unidade: "anos", nome: "Biblioteca do Bebê" },
  ],
  agendar: { rotulo: "Agendar visita", href: email(EMAIL_AGENDAMENTO, "Agendamento de visita à Biblioteca Infantil") },
  projetos: [
    "Lendo o Carnaval",
    "Quinzena do Livro Infantil",
    "Lendo o São João",
    "Lendo as Férias",
    "Criança Lendo, Maranhão Vivendo",
    "Lendo o Natal",
    "Terça na Biblioteca",
  ],
  autores: [
    "Roger Mello",
    "Ruth Rocha",
    "Ana Maria Machado",
    "Bartolomeu Campos de Queirós",
    "Ângela Lago",
    "Josué Montello",
    "Wilson Marques",
    "Lenita Estrela de Sá",
    "Natinho Costa Fênix",
    "Sharlene Serra",
  ],
} as const;

export const REGULAMENTO = {
  portaria: "Portaria nº 135/2025",
  documento: DOCUMENTOS.regulamentoInterno,
};

export const NORMAS = [
  { onde: "Ao chegar", titulo: "Guarda-volumes", texto: "Mochilas e bolsas ficam guardadas; entram materiais de estudo e objetos de valor." },
  { onde: "Nas salas", titulo: "Silêncio", texto: "Celular no modo silencioso nas áreas de leitura." },
  { onde: "Em todo o prédio", titulo: "Comida e bebida", texto: "Só nas áreas permitidas." },
  { onde: "Acessibilidade", titulo: "Elevador", texto: "Preferencial para idosos e pessoas com mobilidade reduzida." },
  { onde: "No Telecentro", titulo: "Uso dos computadores", texto: "Descumprir as regras pode suspender o uso por 30 a 90 dias." },
] as const;
