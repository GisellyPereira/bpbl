import type { CorLivro } from "@/components/livros";

const SEQUENCIA: CorLivro[] = [
  "vinho",
  "azul",
  "creme",
  "verde",
  "amarelo",
  "rosa",
  "terracota",
  "celeste",
  "laranja",
  "salvia",
];

export const MAXIMO_POR_FILEIRA = 5;

export function corDaObra(id: string): CorLivro {
  let hash = 2166136261;
  for (const caractere of id) hash = Math.imul(hash ^ caractere.charCodeAt(0), 16777619);
  return SEQUENCIA[Math.abs(hash) % SEQUENCIA.length];
}

export function coresSemRepetir(ids: string[]): CorLivro[] {
  const cores: CorLivro[] = [];
  for (const id of ids) {
    const vizinhas = cores.slice(-MAXIMO_POR_FILEIRA);
    const preferida = SEQUENCIA.indexOf(corDaObra(id));
    const livre = SEQUENCIA.map((_, passo) => SEQUENCIA[(preferida + passo) % SEQUENCIA.length]).find(
      (cor) => !vizinhas.includes(cor),
    );
    cores.push(livre ?? SEQUENCIA[preferida]);
  }
  return cores;
}
