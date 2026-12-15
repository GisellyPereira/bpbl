import { apiConfigurada, buscarArquivo, PASTAS_DE_ARQUIVOS } from "@/lib/api/cliente";

const TIPOS: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
  avif: "image/avif",
  svg: "image/svg+xml",
  pdf: "application/pdf",
};

async function buscarComNovaTentativa(caminho: string, intervalo: string | null) {
  for (let tentativa = 1; ; tentativa++) {
    try {
      const resposta = await buscarArquivo(caminho, intervalo);
      if (resposta.status < 500 || tentativa === 2) return resposta;
    } catch (erro) {
      if (tentativa === 2) throw erro;
    }
    await new Promise((pronto) => setTimeout(pronto, 400));
  }
}

function naoEncontrado() {
  return new Response("Arquivo não encontrado", { status: 404 });
}

export async function GET(requisicao: Request, contexto: RouteContext<"/arquivos/[...caminho]">) {
  const { caminho } = await contexto.params;
  const partes = caminho.map((parte) => {
    try {
      return decodeURIComponent(parte);
    } catch {
      return "";
    }
  });

  const pastaPermitida = (PASTAS_DE_ARQUIVOS as readonly string[]).includes(partes[0]);
  const seguro = partes.every((parte) => parte && parte !== "." && parte !== ".." && !parte.includes("/"));
  const extensao = partes.at(-1)?.split(".").pop()?.toLowerCase() ?? "";
  const tipo = TIPOS[extensao];

  if (!apiConfigurada || !pastaPermitida || !seguro || !tipo || partes.length < 2) return naoEncontrado();

  const intervalo = requisicao.headers.get("range");
  const resposta = await buscarComNovaTentativa(partes.map(encodeURIComponent).join("/"), intervalo);
  if (!resposta.ok || !resposta.body) {
    return new Response("Arquivo indisponível", { status: resposta.status === 404 ? 404 : 502 });
  }

  const repassar = (nome: string) => {
    const valor = resposta.headers.get(nome);
    return valor ? { [nome]: valor } : {};
  };

  return new Response(resposta.body, {
    status: resposta.status,
    headers: {
      "Content-Type": tipo,
      ...(extensao === "svg" && { "Content-Disposition": "attachment" }),
      ...repassar("Content-Length"),
      ...repassar("Content-Range"),
      ...repassar("Accept-Ranges"),
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
