const EXPRESSOES = [
  "Biblioteca Pública Benedito Leite",
  "Biblioteca Benedito Leite",
  "Sistema Estadual de Bibliotecas Públicas",
  "Sistema Nacional de Bibliotecas Públicas",
  "Academia Maranhense de Letras",
  "Ministério da Cultura",
  "Fundação Dorina Nowill",
  "Instituto Brasileiro de Geografia e Estatística",
  "Memorial Bandeira Tribuzzi",
  "Dia Nacional do Livro",
  "Dia Internacional do Livro",
  "Dia do Livro",
  "Dia do Servidor Público",
  "Dia do Bibliotecário",
  "Dia das Mães",
  "Dia dos Pais",
  "Dia das Crianças",
  "Dia da Criança",
  "Dia do Folclore",
  "Consciência Negra",
  "Terça do Cordel",
  "Praia Grande",
  "Via Sacra",
  "Pequeno Príncipe",
  "País das Maravilhas",
  "Pavão Misterioso",
  "Paper Toys",
  "Monteiro Lobato",
  "Santa Clara",
  "Rio de Janeiro",
  "Feira do Livro de São Luís",
  "Academia Imperatrizense de Letras",
  "Farol do Saber",
  "Conecta Biblioteca",
  "Natal de Todos",
  "São João de Todos",
  "Ação Global",
  "Bolsa Escola",
  "Trizidela do Vale",
];

const PALAVRAS = [
  "BPBL", "SEBP", "SNBP", "SECMA", "SECTI", "SECTUR", "SEDUC", "IEMA", "UFMA", "UEMA", "IFMA", "AML", "FBN",
  "GEPPLEM", "NEDHEL", "CISAF", "IBGE", "MEC", "MinC", "GT", "MA", "PcD", "TEA", "ENEM", "SESC", "SENAC",
  "I", "II", "III", "IV", "VI", "VII", "VIII", "IX", "XI", "XII", "XIX", "XX", "XXI", "XXII", "XXIII",
  "Maranhão", "Brasil", "São", "Luís", "Luis", "Pedreiras", "Lumiar", "Barreirinhas", "Icatu", "Trizidela",
  "Fortaleza", "Bacabeira", "Rosário", "Caxias", "Cidelândia", "Maracanã", "Imperatriz", "Timon", "Codó",
  "Paço", "Brejão",
  "Benedito", "Leite", "João", "Viriato", "Corrêa", "Correa", "Ciro", "Falcão", "Dino", "Flávio", "Maura",
  "Luza", "Frazão", "Charles", "Simões", "Francisco", "Silvia", "Castrillón", "Tupinambá", "Aldo", "Antenor",
  "Amaral", "Fran", "Paxeco", "Orlando", "Pereira", "Lima", "Nogueiras", "Hamelin", "Alice", "Mário",
  "Meireles", "Genoveva", "Dorina", "Nowill", "Wilson", "Marques", "Nastácia", "Divineia", "Sálvio",
  "Tribuzzi", "Luiz", "Percival", "Leme", "Britto", "Janaína", "Gonçalves", "Dias", "Kulturtour", "Recode",
  "Libras", "Natal", "Carnaval", "Páscoa",
];

const normal = (texto: string) => texto.toLocaleLowerCase("pt-BR");
const PALAVRA_CERTA = new Map(PALAVRAS.map((palavra) => [normal(palavra), palavra]));
const LETRA = /[\p{L}\p{M}]+/gu;

export function estaEmCaixaAlta(texto: string) {
  const letras = texto.match(/\p{L}/gu) ?? [];
  if (letras.length < 2) return false;
  const maiusculas = letras.filter((letra) => letra !== normal(letra)).length;
  return maiusculas / letras.length > 0.6;
}

function maiusculaInicial(texto: string) {
  return texto.replace(/(^|[|–—.!?]\s+)([^\p{L}\p{N}]*)(\p{L})/gu, (_, antes, meio, letra: string) => {
    return antes + meio + letra.toLocaleUpperCase("pt-BR");
  });
}

export function semCaixaAlta(texto: string) {
  if (!estaEmCaixaAlta(texto)) return texto;

  const unido = /^\p{L}(?: \p{L})+$/u.test(texto) ? texto.replace(/ /g, "") : texto;

  let resultado = normal(unido);
  for (const expressao of EXPRESSOES) {
    resultado = resultado.replace(new RegExp(`(?<![\\p{L}])${normal(expressao)}(?![\\p{L}])`, "gu"), expressao);
  }
  resultado = resultado.replace(LETRA, (palavra) =>
    palavra === normal(palavra) ? (PALAVRA_CERTA.get(palavra) ?? palavra) : palavra,
  );
  return maiusculaInicial(resultado);
}
