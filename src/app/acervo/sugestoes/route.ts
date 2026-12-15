import { sugerirObras } from "@/lib/acervo";

export async function GET(requisicao: Request) {
  const busca = new URL(requisicao.url).searchParams.get("q") ?? "";
  return Response.json(await sugerirObras(busca.slice(0, 255)));
}
