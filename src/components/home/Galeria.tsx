import Link from "next/link";
import { Suspense } from "react";
import { Revelar } from "@/components/animacao";
import {
  Botao,
  Enfase,
  ImagemCarregavel,
  Subtitulo,
  Titulo,
} from "@/components/ui";
import { MOSAICO, type Foto } from "@/conteudo/galeria";
import { listarAlbuns } from "@/lib/galeria";

const ALTURAS = [
  [311, 503],
  [205, 330, 273],
];

type FotoDoMosaico = Foto & { href?: string };

const FOTOS_NO_MOSAICO = ALTURAS.reduce((total, coluna) => total + coluna.length, 0);

function Mosaico({ colunas }: { colunas: FotoDoMosaico[][] }) {
  return colunas.map((coluna, c) => (
    <div key={c} className="flex min-h-0 flex-col gap-1.5">
      {coluna.map((foto, f) => {
        const imagem = (
          <ImagemCarregavel
            classeMoldura="size-full"
            src={foto.src}
            alt={foto.alt}
            width={foto.largura}
            height={foto.altura}
            sizes="(min-width: 1024px) 24vw, 50vw"
            className="size-full object-cover object-[center_30%] transition-[opacity,scale] duration-[1.2s] ease-out group-hover:scale-[1.04]"
          />
        );
        return (
          <div
            key={foto.src}
            className="group relative min-h-0 overflow-hidden rounded-[10px] sm:rounded-[12px]"
            style={{ flex: ALTURAS[c][f] }}
          >
            {foto.href ? (
              <Link href={foto.href} className="block size-full">
                {imagem}
              </Link>
            ) : (
              imagem
            )}
          </div>
        );
      })}
    </div>
  ));
}

async function MosaicoDosAlbuns() {
  const { itens } = await listarAlbuns({ pagina: 1 });
  const fotos: FotoDoMosaico[] = itens.flatMap((album) =>
    album.capa
      ? [{ src: album.capa.src, alt: album.titulo, largura: album.capa.largura, altura: album.capa.altura, href: `/galeria/${album.slug}` }]
      : [],
  );
  if (fotos.length < FOTOS_NO_MOSAICO) return <Mosaico colunas={MOSAICO} />;

  let proxima = 0;
  const colunas = ALTURAS.map((coluna) => coluna.map(() => fotos[proxima++]));
  return <Mosaico colunas={colunas} />;
}

export function Galeria() {
  return (
    <section
      aria-labelledby="titulo-galeria"
      className="grid grid-cols-[minmax(0,1fr)] bg-areia lg:h-[calc(100svh-58px)] lg:min-h-[600px] lg:grid-cols-[745fr_695fr]"
    >
      <div className="flex min-w-0 flex-col justify-center px-4 py-10 min-[360px]:px-6 sm:py-16 lg:pr-4 lg:pl-[clamp(5rem,7vw,10rem)]">
        <Revelar efeito="texto">
          <Titulo id="titulo-galeria" tamanho="vitrine">
            <span className="font-medium">A Biblioteca</span>{" "}
            <br />
            <Enfase>em movimento</Enfase>
          </Titulo>
        </Revelar>
        <Revelar efeito="subir" atraso={350} className="mt-5">
          <Subtitulo tamanho="destaque" className="max-w-[446px]">
            Jornais maranhenses, obras raras e manuscritos: histórias
            preservadas pela Biblioteca e abertas à consulta no Acervo Digital.
          </Subtitulo>
        </Revelar>
        <Revelar efeito="subir" atraso={500} className="mt-7 self-start">
          <Botao href="/galeria" variante="vinho">
            Galeria
          </Botao>
        </Revelar>
      </div>

      <Revelar
        efeito="escala"
        className="grid grid-cols-2 gap-2.5 p-2.5 lg:min-h-0 lg:grid-rows-[minmax(0,1fr)] lg:py-[9px] lg:pr-[10px] lg:pl-[13px]"
      >
        <Suspense fallback={<Mosaico colunas={MOSAICO} />}>
          <MosaicoDosAlbuns />
        </Suspense>
      </Revelar>
    </section>
  );
}
