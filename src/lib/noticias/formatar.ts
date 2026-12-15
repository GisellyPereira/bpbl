const MES_CURTO = new Intl.DateTimeFormat("pt-BR", { month: "short", timeZone: "UTC" });

function paraData(iso: string) {
  return new Date(`${iso}T12:00:00Z`);
}

const valida = (iso: string) => /^\d{4}-\d{2}-\d{2}$/.test(iso);

export function mesCurto(iso: string) {
  if (!valida(iso)) return "";
  return MES_CURTO.format(paraData(iso)).replace(".", "");
}

export function dia(iso: string) {
  if (!valida(iso)) return "";
  return String(paraData(iso).getUTCDate());
}

export function dataCurta(iso: string) {
  if (!valida(iso)) return "";
  const data = paraData(iso);
  return `${data.getUTCDate()} ${mesCurto(iso)} ${data.getUTCFullYear()}`;
}

export function ano(iso: string) {
  if (!valida(iso)) return "";
  return String(paraData(iso).getUTCFullYear());
}

export function semMarcacao(texto: string) {
  return texto
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/\s*\n\s*/g, " ");
}
