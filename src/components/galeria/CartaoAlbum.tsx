import Link from "next/link";
import { cn, ImagemCarregavel, Titulo } from "@/components/ui";
import { dataNumerica } from "@/lib/galeria/formatar";
import type { Album } from "@/lib/galeria";

type CartaoAlbumProps = {
  album: Album;
  alto: boolean;
  esticar?: boolean;
};

export function CartaoAlbum({ album, alto, esticar = false }: CartaoAlbumProps) {
  return (
    <Link href={`/galeria/${album.slug}`} className={cn("group flex flex-col", esticar && "md:flex-1")}>
      <span
        className={cn(
          "relative block aspect-[4/3] overflow-hidden rounded-[12px] bg-esqueleto sm:rounded-[15px]",
          alto ? "md:aspect-[325/386]" : "md:aspect-[325/193]",
          esticar && "md:flex-1",
        )}
      >
        {album.capa && (
          <ImagemCarregavel
            src={album.capa.src}
            alt=""
            fill
            sizes="(min-width: 768px) 325px, (min-width: 480px) 45vw, 92vw"
            classeMoldura="absolute inset-0"
            escurecer
            className="object-cover object-[center_30%] transition-[opacity,scale] duration-[1.2s] ease-out group-hover:scale-[1.04]"
          />
        )}
      </span>
      {album.data && (
        <span className="mt-2.5 font-texto text-[0.8125rem] leading-[1.6] font-extralight text-cinza sm:text-[0.9125rem]">
          Publicado em {dataNumerica(album.data)}
        </span>
      )}
      <Titulo
        as="span"
        tamanho="card"
        animarPalavras={false}
        className="mt-1.5 block text-[clamp(1.0625rem,1.6vw,1.375rem)] leading-[1.25] italic transition-colors duration-300 group-hover:text-vinho sm:mt-2"
      >
        {album.titulo}
      </Titulo>
    </Link>
  );
}
