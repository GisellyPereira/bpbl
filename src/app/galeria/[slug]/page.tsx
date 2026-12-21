import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Album, CabecalhoAlbum, EsqueletoAlbum } from "@/components/galeria";
import { buscarAlbum } from "@/lib/galeria";

export function generateStaticParams() {
  return [{ slug: "album" }];
}

export async function generateMetadata({ params }: PageProps<"/galeria/[slug]">): Promise<Metadata> {
  const album = await buscarAlbum((await params).slug);
  if (!album) return { title: "Álbum não encontrado | Biblioteca Pública Benedito Leite" };
  return {
    title: `${album.titulo} | Galeria | Biblioteca Pública Benedito Leite`,
    description: `${album.fotos.length} fotografias do álbum “${album.titulo}”, publicado pela Biblioteca Pública Benedito Leite.`,
  };
}

async function ConteudoDoAlbum({ params }: Pick<PageProps<"/galeria/[slug]">, "params">) {
  const album = await buscarAlbum((await params).slug);
  if (!album) notFound();
  return <Album album={album} />;
}

export default function PaginaAlbum({ params }: PageProps<"/galeria/[slug]">) {
  return (
    <article>
      <CabecalhoAlbum />
      <Suspense fallback={<EsqueletoAlbum />}>
        <ConteudoDoAlbum params={params} />
      </Suspense>
    </article>
  );
}
