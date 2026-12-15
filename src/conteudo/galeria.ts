export type Foto = {
  src: string;
  alt: string;
  largura: number;
  altura: number;
};

export const MOSAICO: Foto[][] = [
  [
    { src: "/imagens/galeria/oficina-jornais.png", alt: "Grupo posa diante de um painel com a palavra Jornais", largura: 2048, altura: 1638 },
    { src: "/imagens/galeria/aniversario-195-anos.png", alt: "Duas mulheres ao lado do bolo de aniversário de 195 anos da Biblioteca", largura: 1639, altura: 2048 },
  ],
  [
    { src: "/imagens/galeria/apresentacao-cultural.png", alt: "Apresentação cultural com cocares coloridos", largura: 2048, altura: 1639 },
    { src: "/imagens/galeria/plateia-cerimonia.png", alt: "Plateia com faixas amarelas acompanha uma cerimônia no auditório", largura: 2048, altura: 1640 },
    { src: "/imagens/galeria/danca-tradicional.png", alt: "Dançarina com saia florida em apresentação de dança tradicional", largura: 2048, altura: 1639 },
  ],
];
