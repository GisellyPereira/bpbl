type Ponto = [number, number];

export type Etiqueta = {
  texto: string;
  ponto: Ponto;
  ancora: Ponto;
  alinhar: { x: "inicio" | "centro" | "fim"; y: "topo" | "centro" | "base" };
  larguraMax?: number;
};

export const ETIQUETAS: Etiqueta[] = [
  {
    texto: "Janelas encimadas por frontões",
    ponto: [341.3, 71.7],
    ancora: [262, 40],
    alinhar: { x: "fim", y: "centro" },
    larguraMax: 20,
  },
  {
    texto: "Pórtico com seis colunas coríntias",
    ponto: [600.4, 262.8],
    ancora: [632, -32],
    alinhar: { x: "centro", y: "base" },
  },
  {
    texto: "Alas semicirculares",
    ponto: [139, 358.4],
    ancora: [8, 590],
    alinhar: { x: "inicio", y: "topo" },
  },
  {
    texto: "Escadaria de acesso",
    ponto: [809, 537.5],
    ancora: [1256, 590],
    alinhar: { x: "fim", y: "topo" },
  },
];
