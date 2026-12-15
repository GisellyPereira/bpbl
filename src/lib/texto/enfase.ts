const LIGACOES = new Set(
  "a o as os e é de do da dos das em no na nos nas com para pra por pelo pela pelos pelas ao aos à às um uma que se".split(" "),
);

export function enfatizarFinal(titulo: string) {
  const texto = titulo.trim();
  if (!texto || texto.includes("*")) return texto;

  const separador = texto.match(/^(.+?(?::|\s[|–—-]))\s+(\S+(?:\s+\S+){0,3})$/);
  if (separador) return `${separador[1]} *${separador[2]}*`;

  const palavras = texto.split(/\s+/);
  const total = palavras.length;
  let inicio = total - (total <= 4 ? 1 : total <= 8 ? 2 : 3);
  while (inicio < total - 1 && LIGACOES.has(palavras[inicio].toLowerCase())) inicio++;

  const comeco = palavras.slice(0, inicio).join(" ");
  const fim = palavras.slice(inicio).join(" ");
  return comeco ? `${comeco} *${fim}*` : `*${fim}*`;
}
