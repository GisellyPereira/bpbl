type Regras = {
  largura: number;
  espaco: number;
  padrao: number[];
  minima: number;
  maxima: number;
};

export type Lugar = {
  fracao: number;
  vizinhas: number;
  altura: number;
};

export const MOSAICO_LARGO: Regras = { largura: 1040, espaco: 25, padrao: [2, 3, 2, 1, 3], minima: 240, maxima: 500 };
export const MOSAICO_ESTREITO: Regras = { largura: 355, espaco: 10, padrao: [1, 2, 2], minima: 130, maxima: 290 };

const MAXIMO_POR_LINHA = 4;

function alturaDaLinha(proporcoes: number[], { largura, espaco }: Regras) {
  const soma = proporcoes.reduce((total, proporcao) => total + proporcao, 0);
  return (largura - espaco * (proporcoes.length - 1)) / soma;
}

function desvio(proporcoes: number[], regras: Regras) {
  const altura = alturaDaLinha(proporcoes, regras);
  if (altura > regras.maxima) return altura - regras.maxima;
  if (altura < regras.minima) return (regras.minima - altura) * 3;
  return 0;
}

function melhorFechamento(proporcoes: number[], regras: Regras) {
  let melhor = { desvio: desvio(proporcoes, regras), linhas: [proporcoes] };
  for (let corte = 1; corte < proporcoes.length; corte++) {
    const linhas = [proporcoes.slice(0, corte), proporcoes.slice(corte)];
    const total = linhas.reduce((soma, linha) => soma + desvio(linha, regras), 0);
    if (total < melhor.desvio) melhor = { desvio: total, linhas };
  }
  return melhor.linhas;
}

export function montarMosaico(proporcoes: number[], regras: Regras): Lugar[] {
  const linhas: number[][] = [];
  let inicio = 0;

  for (let vez = 0; inicio < proporcoes.length; vez++) {
    const restantes = proporcoes.length - inicio;
    let quantidade = Math.min(regras.padrao[vez % regras.padrao.length], restantes);
    const linha = () => proporcoes.slice(inicio, inicio + quantidade);
    while (alturaDaLinha(linha(), regras) > regras.maxima && quantidade < Math.min(MAXIMO_POR_LINHA, restantes)) {
      quantidade++;
    }
    while (alturaDaLinha(linha(), regras) < regras.minima && quantidade > 1) quantidade--;
    linhas.push(linha());
    inicio += quantidade;
  }

  if (linhas.length > 1 && alturaDaLinha(linhas[linhas.length - 1], regras) > regras.maxima) {
    const ultima = linhas.pop()!;
    const juntas = [...linhas.pop()!, ...ultima];
    linhas.push(...melhorFechamento(juntas, regras));
  }

  return linhas.flatMap((linha) => {
    const soma = linha.reduce((total, proporcao) => total + proporcao, 0);
    const altura = Math.min(alturaDaLinha(linha, regras), regras.maxima);
    return linha.map((proporcao) => ({ fracao: proporcao / soma, vizinhas: linha.length, altura }));
  });
}

export function medidas({ fracao, vizinhas, altura }: Lugar, { largura, espaco }: Regras) {
  return {
    largura: `calc((100% - ${(vizinhas - 1) * espaco}px) * ${fracao.toFixed(5)} - 0.05px)`,
    altura: `calc(${(altura / largura).toFixed(5)} * 100cqw)`,
  };
}
