import { BIBLIOTECA } from "./biblioteca";

const EMAIL_INFORMACAO = "informacaoutilitaria.bpbl@gmail.com";
const EMAIL_DIRECAO_INFANTIL = "bpbl.secmac@gmail.com";

export const DADOS_DE_CONTATO = [
  {
    rotulo: "Endereço",
    titulo: "Praça do Panteon, s/n Centro, São Luís – MA",
    texto: "CEP: 65020-430",
  },
  {
    rotulo: "Horário",
    titulo: "Segunda a sexta\n8h30 às 18h30",
    texto: "Horário de funcionamento da Biblioteca Pública Benedito Leite",
  },
  {
    rotulo: "Como chegar",
    titulo: "Na parte mais alta e central da cidade",
    texto: "Anexo e Biblioteca Infantil: entrada pela Av. Silva Maia.",
  },
] as const;

export type CanalDeContato = {
  rotulo: string;
  titulo: string;
  texto?: string;
  itens?: string[];
  contato: { rotulo: string; href: string };
};

const email = (endereco: string) => ({ rotulo: endereco, href: `mailto:${endereco}` });

export const CANAIS: CanalDeContato[] = [
  {
    rotulo: "Segunda a sexta",
    titulo: "Agendamento e informações diversas",
    texto:
      "Precisa de orientação ou deseja agendar um atendimento? Entre em contato com nosso Serviço de Informação Utilitária.",
    contato: email(EMAIL_INFORMACAO),
  },
  {
    rotulo: "Grupos",
    titulo: "Renovação de livros",
    texto: "Prorrogue o prazo de empréstimo dos seus livros entrando em contato com a equipe da Biblioteca.",
    contato: email(BIBLIOTECA.contato.email),
  },
  {
    rotulo: "Biblioteca Infantil",
    titulo: "Falar com a direção",
    texto:
      "Entre em contato com a direção da Biblioteca Infantil para tratar de atividades, visitas e outras informações.",
    contato: email(EMAIL_DIRECAO_INFANTIL),
  },
  {
    rotulo: "Segunda a sexta",
    titulo: "WhatsApp",
    texto: "Fale diretamente com a Biblioteca pelo WhatsApp para esclarecer dúvidas e solicitar informações.",
    contato: { rotulo: `+55 ${BIBLIOTECA.contato.whatsapp}`, href: BIBLIOTECA.contato.whatsappLink },
  },
  {
    rotulo: "Grupos",
    titulo: "Cadastro para carteirinha",
    texto: "Documentos necessários: RG, CPF, comprovante de endereço atualizado e e-mail válido.",
    contato: email(EMAIL_INFORMACAO),
  },
  {
    rotulo: "Biblioteca Infantil",
    titulo: "Empréstimos de livros",
    itens: [
      "É necessário ter carteirinha",
      "Até 3 livros por empréstimo",
      "Prazo de até 8 dias",
      "Renovação de até duas vezes",
    ],
    contato: email(BIBLIOTECA.contato.email),
  },
];

export const APRESENTACAO_CONTATOS = [
  "Desde 1831, a Biblioteca Pública Benedito Leite preserva a história, a cultura e a memória do Maranhão. Mais do que um lugar de pesquisa e leitura, é um espaço de conhecimento e acesso à informação, aberto a todos.",
  "Conheça nossa localização e encontre os canais de atendimento para tirar dúvidas, agendar visitas e descobrir tudo o que a Biblioteca tem a oferecer.",
];
