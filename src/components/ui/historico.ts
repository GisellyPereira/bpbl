type Historico = { paginas: number; ultima: string };

declare global {
  interface Window {
    __historicoBpbl?: Historico;
  }
}

function historico() {
  window.__historicoBpbl ??= { paginas: 0, ultima: "" };
  return window.__historicoBpbl;
}

export function registrarPagina(endereco: string) {
  const atual = historico();
  if (endereco === atual.ultima) return;
  atual.ultima = endereco;
  atual.paginas += 1;
}

export function temPaginaAnterior() {
  return historico().paginas > 1;
}
