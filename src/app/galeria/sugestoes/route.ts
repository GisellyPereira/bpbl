import { sugerirAlbuns } from "@/lib/galeria";

export async function GET(requisicao: Request) {
  const busca = new URL(requisicao.url).searchParams.get("q") ?? "";
  return Response.json(await sugerirAlbuns(busca.slice(0, 255)));
}
