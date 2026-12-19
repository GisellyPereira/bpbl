import type { ReactNode } from "react";
import { Revelar } from "@/components/animacao";
import { Container, LinkVoltar, Selo, Skeleton, Subtitulo } from "@/components/ui";
import type { Album as AlbumDaGaleria } from "@/lib/galeria";
import { CabecalhoGaleria } from "./CabecalhoGaleria";
import { FotosDoAlbum } from "./FotosDoAlbum";

function Faixa({ children }: { children: ReactNode }) {
  return (
    <section
      aria-labelledby="titulo-album"
      className="relative mt-16 bg-[#efebe4] pt-[64px] pb-16 sm:mt-[76px] sm:pt-[100px] sm:pb-[72px]"
    >
      <Selo />
      <Container>{children}</Container>
    </section>
  );
}

export function CabecalhoAlbum() {
  return (
    <Container>
      <div className="mx-auto max-w-[1040px]">
        <LinkVoltar href="/galeria" className="mt-[22px] sm:mt-[52px]" />
      </div>
      <header className="pt-6 sm:pt-10">
        <CabecalhoGaleria>Fotografias publicadas pela Biblioteca no álbum do site</CabecalhoGaleria>
      </header>
    </Container>
  );
}

export function Album({ album }: { album: AlbumDaGaleria }) {
  return (
    <Faixa>
      <Revelar efeito="subir" className="mx-auto flex max-w-[260px] flex-col items-center gap-2 text-center">
        <p className="font-titulo text-[0.9375rem] font-medium text-tinta italic sm:text-base">Álbum:</p>
        <Subtitulo
          id="titulo-album"
          role="heading"
          aria-level={2}
          tamanho="destaque"
          className="font-extralight text-balance text-tinta"
        >
          {album.titulo}
        </Subtitulo>
      </Revelar>
      <div className="mt-10 sm:mt-[72px]">
        <FotosDoAlbum fotos={album.fotos} titulo={album.titulo} />
      </div>
    </Faixa>
  );
}

export function EsqueletoAlbum() {
  return (
    <Faixa>
      <div className="mx-auto flex flex-col items-center gap-3">
        <Skeleton className="h-4 w-14" />
        <Skeleton className="h-6 w-56" />
      </div>
      <div className="mx-auto mt-10 grid max-w-[1040px] grid-cols-2 gap-2.5 sm:mt-[72px] sm:grid-cols-3 sm:gap-[25px]">
        <Skeleton className="col-span-2 aspect-[3/2] rounded-[12px] sm:aspect-[685/449]" />
        <Skeleton className="aspect-[4/5] rounded-[12px] sm:aspect-[330/449]" />
        <Skeleton className="aspect-[4/5] rounded-[12px] sm:aspect-[330/337]" />
        <Skeleton className="aspect-[4/5] rounded-[12px] sm:aspect-[330/337]" />
        <Skeleton className="hidden aspect-[330/337] rounded-[12px] sm:block" />
      </div>
    </Faixa>
  );
}
