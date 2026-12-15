import Link from "next/link";
import { cn, ImagemCarregavel, LinkSeta, Rotulo, Subtitulo, Titulo } from "@/components/ui";
import { ano, dia, mesCurto, semMarcacao } from "@/lib/noticias/formatar";
import type { Noticia } from "@/lib/noticias/tipos";
import { CapaPadrao } from "./CapaPadrao";

type ItemNoticiaProps = {
  noticia: Noticia;
  italico?: boolean;
};

export function ItemNoticia({ noticia, italico = false }: ItemNoticiaProps) {
  const href = `/noticias/${noticia.slug}`;

  return (
    <article className="group relative grid grid-cols-[48px_minmax(0,1fr)] items-center gap-x-3 gap-y-2 border-b border-linha py-6 min-[300px]:grid-cols-[64px_minmax(0,1fr)] min-[360px]:grid-cols-[88px_minmax(0,1fr)] min-[360px]:gap-x-5 sm:grid-cols-[142px_minmax(0,1fr)] sm:gap-x-9 lg:grid-cols-[142px_minmax(0,1fr)_132px_86px]">
      {noticia.imagem ? (
        <ImagemCarregavel
          src={noticia.imagem.src}
          alt={noticia.imagem.alt}
          width={142}
          height={142}
          sizes="(min-width: 640px) 142px, (min-width: 360px) 88px, 64px"
          classeMoldura="col-start-1 row-start-1 aspect-square w-full self-start lg:row-start-auto"
          className="size-full object-cover transition-[opacity,scale] duration-700 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <CapaPadrao className="col-start-1 row-start-1 aspect-square w-full self-start lg:row-start-auto" />
      )}

      <div className="col-start-2 row-span-2 row-start-1 flex min-w-0 flex-col gap-1.5 self-center lg:col-start-auto lg:row-span-1 lg:row-start-auto">
        <Rotulo tracos="nenhum" tom="cinza" className="sm:tracking-[0.13em]">
          {[noticia.categoria.nome, ano(noticia.data)].filter(Boolean).join(" · ")}
        </Rotulo>
        <Titulo
          as="h3"
          tamanho="card"
          animarPalavras={false}
          className={cn(
            italico &&
              "text-[clamp(0.875rem,1.2vw_+_0.4rem,1.375rem)] leading-[1.25] italic tracking-[-0.01em] max-sm:line-clamp-3",
          )}
        >
          <Link
            href={href}
            className="underline decoration-transparent decoration-1 underline-offset-4 transition-[text-decoration-color] duration-300 hover:decoration-current after:absolute after:inset-0"
          >
            {semMarcacao(noticia.titulo)}
          </Link>
        </Titulo>
        <Subtitulo className="hidden leading-[1.3] sm:block">{semMarcacao(noticia.resumo)}</Subtitulo>
      </div>

      <LinkSeta href={href} aria-hidden="true" tabIndex={-1} className="hidden lg:inline-flex">
        Ler notícia
      </LinkSeta>

      {noticia.data && (
        <time
          dateTime={noticia.data}
          className="col-start-1 row-start-2 flex flex-row-reverse items-baseline justify-end gap-1 self-start text-vinho sm:gap-1.5 lg:col-start-auto lg:row-start-auto lg:flex-col lg:items-end lg:gap-0 lg:self-center"
        >
          <span className="font-texto text-[13px] leading-none min-[360px]:text-[15px] sm:text-lg lg:leading-[22px]">
            {mesCurto(noticia.data)}
          </span>
          <span className="font-titulo text-[15px] leading-none min-[360px]:text-lg sm:text-2xl lg:text-[54px] lg:leading-[56px]">
            {dia(noticia.data)}
          </span>
        </time>
      )}
    </article>
  );
}
