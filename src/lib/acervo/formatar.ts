const MEGABYTE = 1024 * 1024;

export function tamanhoArquivo(bytes: number | undefined) {
  if (!bytes) return "";
  if (bytes < MEGABYTE) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / MEGABYTE).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} MB`;
}

export function anoOuSemData(ano: number | undefined) {
  return ano ? String(ano) : "s/d";
}
