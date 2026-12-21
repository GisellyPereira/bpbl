export type CorLivro =
  | "verde"
  | "azul"
  | "azulClaro"
  | "terracota"
  | "tinta"
  | "salvia"
  | "rosa"
  | "marrom"
  | "linha"
  | "mostarda"
  | "vinhoEscuro"
  | "creme"
  | "amarelo";

export type LivroEstante = [x: number, largura: number, altura: number, cor: CorLivro, inclinacao?: number];

export const CORES_LIVRO: Record<CorLivro, string> = {
  verde: "var(--color-livro-verde)",
  azul: "var(--color-livro-azul)",
  azulClaro: "var(--color-livro-azul-claro)",
  terracota: "var(--color-livro-terracota)",
  tinta: "var(--estante-tinta, var(--color-tinta))",
  salvia: "var(--color-livro-salvia)",
  rosa: "var(--color-livro-rosa)",
  marrom: "var(--estante-marrom, var(--color-marrom))",
  linha: "var(--color-linha)",
  mostarda: "var(--color-livro-mostarda)",
  vinhoEscuro: "var(--color-livro-vinho)",
  creme: "var(--color-livro-creme)",
  amarelo: "var(--color-livro-amarelo)",
};

export const ESTANTES: Record<"esquerda" | "direita", LivroEstante[][]> = {
  esquerda: [
    [[8, 20, 71, "verde"], [30, 19, 69, "verde"], [51, 21, 66, "azul"], [74, 23, 55, "terracota"], [99, 23, 57, "azulClaro"], [124, 15, 54, "tinta"], [141, 14, 67, "tinta"], [157, 19, 71, "salvia"], [178, 15, 86, "rosa"], [195, 21, 63, "verde"], [218, 18, 64, "verde"], [238, 16, 82, "terracota"]],
    [[5, 22, 66, "marrom"], [29, 14, 60, "rosa"], [45, 13, 66, "salvia"], [60, 27, 63, "rosa"], [89, 19, 81, "rosa"], [110, 16, 60, "marrom"], [128, 16, 78, "linha"], [146, 27, 81, "marrom"], [175, 21, 53, "mostarda"], [198, 15, 65, "salvia"], [215, 16, 85, "vinhoEscuro"], [233, 21, 67, "verde"]],
    [[9, 19, 82, "azulClaro"], [30, 14, 79, "linha"], [46, 12, 57, "marrom"], [60, 23, 82, "creme"], [80.8, 15, 53, "verde", 9], [102, 21, 80, "amarelo"], [125, 20, 54, "azul"], [147, 13, 64, "creme"], [157.4, 25, 57, "creme", 9], [189, 22, 55, "rosa"], [213, 20, 66, "vinhoEscuro"], [235, 19, 77, "mostarda"]],
    [[20, 23, 74, "azul"], [38.5, 13, 82, "verde", 9], [60, 15, 62, "vinhoEscuro"], [77, 19, 65, "azulClaro"], [98, 20, 66, "verde"], [120, 23, 69, "linha"], [145, 19, 85, "linha"], [166, 20, 76, "amarelo"], [188, 21, 86, "salvia"], [211, 19, 55, "tinta"], [232, 22, 65, "marrom"]],
    [[16, 20, 67, "linha"], [38, 13, 65, "terracota"], [53, 23, 57, "salvia"], [72.4, 15, 70, "mostarda", 9], [95, 27, 69, "vinhoEscuro"], [124, 15, 74, "azul"], [141, 17, 83, "azulClaro"], [160, 25, 58, "mostarda"], [187, 26, 71, "verde"], [215, 20, 61, "rosa"], [237, 17, 53, "vinhoEscuro"]],
  ],
  direita: [
    [[6, 19, 71, "linha"], [31.6, 18, 60, "rosa", -9], [52.9, 14, 77, "linha", -9], [63, 21, 61, "mostarda"], [86, 24, 69, "creme"], [112, 26, 84, "mostarda"], [140, 25, 66, "verde"], [167, 14, 77, "azulClaro"], [183, 16, 64, "mostarda"], [201, 27, 73, "amarelo"], [230, 16, 72, "verde"]],
    [[6, 27, 73, "mostarda"], [35, 21, 71, "verde"], [58, 25, 77, "terracota"], [85, 22, 65, "verde"], [109, 18, 83, "marrom"], [129, 19, 81, "rosa"], [150, 26, 64, "azul"], [178, 13, 64, "mostarda"], [198.6, 25, 73, "azulClaro", -9], [220, 19, 57, "terracota"], [241, 16, 70, "azulClaro"]],
    [[6, 21, 74, "terracota"], [34.3, 12, 69, "rosa", -9], [43, 22, 55, "verde"], [67, 19, 75, "tinta"], [88, 15, 52, "amarelo"], [105, 26, 78, "azulClaro"], [137.9, 12, 63, "salvia", -9], [147, 22, 65, "azul"], [171, 22, 57, "salvia"], [195, 12, 60, "verde"], [209, 13, 61, "terracota"], [224, 20, 84, "verde"]],
    [[6, 13, 57, "verde"], [21, 14, 63, "verde"], [37, 17, 80, "rosa"], [56, 26, 75, "mostarda"], [84, 19, 61, "amarelo"], [105, 22, 67, "rosa"], [129, 14, 69, "rosa"], [145, 24, 76, "creme"], [176.2, 14, 67, "marrom", -9], [187, 18, 62, "vinhoEscuro"], [207, 24, 63, "vinhoEscuro"], [233, 19, 71, "vinhoEscuro"]],
    [[6, 19, 76, "marrom"], [27, 27, 79, "tinta"], [56, 17, 65, "linha"], [75, 26, 66, "mostarda"], [103, 15, 79, "azulClaro"], [120, 18, 73, "verde"], [140, 18, 55, "terracota"], [160, 12, 85, "salvia"], [174, 16, 84, "azul"], [192, 22, 65, "amarelo"], [216, 14, 52, "marrom"], [232, 22, 52, "vinhoEscuro"]],
  ],
};

export type LivroPrateleira = [largura: number, altura: number, cor: CorLivro];

export const PRATELEIRA_CELULAR: Record<"esquerda" | "direita", LivroPrateleira[]> & {
  pilha: [largura: number, altura: number, cor: CorLivro, deslocamento: number][];
} = {
  esquerda: [
    [11, 44, "verde"],
    [10, 48, "verde"],
    [12, 42, "azul"],
    [13, 36, "terracota"],
    [9, 50, "rosa"],
    [12, 47, "salvia"],
    [9, 52, "tinta"],
    [11, 45, "amarelo"],
  ],
  pilha: [
    [80, 9, "mostarda", 6],
    [100, 19, "vinhoEscuro", 0],
    [90, 11, "verde", -4],
  ],
  direita: [
    [12, 50, "azulClaro"],
    [11, 43, "creme"],
    [10, 53, "verde"],
    [13, 46, "terracota"],
    [9, 40, "mostarda"],
    [12, 48, "azul"],
    [11, 44, "rosa"],
    [13, 51, "salvia"],
  ],
};
