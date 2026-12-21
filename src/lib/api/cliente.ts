import { connection } from "next/server";
export const API_URL = process.env.BPBL_API_URL?.replace(/\/+$/, "");

const USUARIO = process.env.BPBL_API_USUARIO;
const SENHA = process.env.BPBL_API_SENHA;

export const apiConfigurada = Boolean(API_URL);

function cabecalhos(): HeadersInit {
  const cabecalhos: Record<string, string> = { Accept: "application/json" };
  if (USUARIO && SENHA) {
    cabecalhos.Authorization = `Basic ${Buffer.from(`${USUARIO}:${SENHA}`).toString("base64")}`;
  }
  return cabecalhos;
}

export class ErroApi extends Error {
  constructor(
    readonly status: number,
    readonly caminho: string,
    mensagem?: string,
  ) {
    super(mensagem ?? `API do BPBL respondeu ${status} em ${caminho}`);
  }
}

const TEMPO_LIMITE = 6000;
const PAUSA_APOS_FALHA = 60_000;

let indisponivelAte = 0;

export async function buscarNaApi<T>(caminho: string): Promise<T | null> {
  if (!API_URL) throw new Error("BPBL_API_URL não configurada");
  await connection();
  if (Date.now() < indisponivelAte) throw new ErroApi(503, caminho, "API do BPBL indisponível no momento");

  let resposta: Response;
  try {
    resposta = await fetch(`${API_URL}${caminho}`, {
      headers: cabecalhos(),
      signal: AbortSignal.timeout(TEMPO_LIMITE),
    });
  } catch (erro) {
    indisponivelAte = Date.now() + PAUSA_APOS_FALHA;
    throw erro;
  }

  if (resposta.status === 404) return null;
  if (!resposta.ok) throw new ErroApi(resposta.status, caminho);
  if (!resposta.headers.get("content-type")?.includes("json")) {
    indisponivelAte = Date.now() + PAUSA_APOS_FALHA;
    throw new ErroApi(resposta.status, caminho, "API do BPBL respondeu sem JSON");
  }
  return (await resposta.json()) as T;
}

export function desembrulhar<T>(resposta: unknown): T | null {
  if (resposta && typeof resposta === "object" && "success" in resposta) {
    const { success, data } = resposta as { success: boolean; data?: T };
    return success ? (data ?? null) : null;
  }
  return resposta as T;
}

function decodificar(parte: string) {
  try {
    return decodeURIComponent(parte);
  } catch {
    return parte;
  }
}

export const PASTAS_DE_ARQUIVOS = ["uploads", "storage"] as const;

const SITE_OFICIAL = /^https?:\/\/(?:www\.)?bpbl\.ma\.gov\.br(?=\/)/i;

const CAMINHO_DA_API = API_URL ? new URL(API_URL).pathname.replace(/\/+$/, "") : "";

function semCaminhoDaApi(caminho: string) {
  return CAMINHO_DA_API && caminho.startsWith(`${CAMINHO_DA_API}/`) ? caminho.slice(CAMINHO_DA_API.length) : caminho;
}

export function urlCompleta(caminho: string | null | undefined): string | undefined {
  if (!caminho) return undefined;
  const relativo = semCaminhoDaApi(
    (caminho.startsWith(API_URL ?? "\0") ? caminho.slice(API_URL!.length) : caminho).replace(SITE_OFICIAL, ""),
  );
  if (/^https?:\/\//.test(relativo)) return relativo;
  const limpo = relativo.replace(/^\/+/, "");
  const pasta = limpo.split("/")[0];
  if ((PASTAS_DE_ARQUIVOS as readonly string[]).includes(pasta)) {
    return `/arquivos/${limpo.split("/").map((parte) => encodeURIComponent(decodificar(parte))).join("/")}`;
  }
  return `${API_URL ?? ""}/${limpo}`;
}

export async function buscarArquivo(caminho: string, intervalo?: string | null) {
  if (!API_URL) throw new Error("BPBL_API_URL não configurada");
  const cabecalhosArquivo = new Headers(cabecalhos());
  cabecalhosArquivo.delete("Accept");
  cabecalhosArquivo.set("Accept-Encoding", "identity");
  if (intervalo) cabecalhosArquivo.set("Range", intervalo);
  return fetch(`${API_URL}/${caminho}`, { headers: cabecalhosArquivo });
}
