let paginasAbertas = 0;
let ultimaPagina = "";

export function registrarPagina(endereco: string) {
  if (endereco === ultimaPagina) return;
  ultimaPagina = endereco;
  paginasAbertas += 1;
}

export function temPaginaAnterior() {
  return paginasAbertas > 1;
}
