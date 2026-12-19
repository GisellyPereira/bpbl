import Link from "next/link";
import { Revelar } from "@/components/animacao";
import { cn, LinkSeta, Rotulo, Titulo } from "@/components/ui";
import { dataCurta, semMarcacao } from "@/lib/noticias/formatar";
import type { Noticia } from "@/lib/noticias/tipos";

const CORES = ["border-amarelo", "border-vinho", "border-marrom"];

export function NaMesmaEstante({ noticias }: { noticias: Noticia[] }) {
  if (!noticias.length) return null;

  return (
    <section aria-labelledby="titulo-mesma-estante" className="pt-12 sm:pt-[90px]">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
        <Revelar efeito="texto">
          <Titulo id="titulo-mesma-estante" className="text-[clamp(1.625rem,2.64vw,2.375rem)] leading-tight italic">
            Na mesma estante
          </Titulo>
        </Revelar>
        <LinkSeta href="/noticias" className="text-base underline decoration-current sm:text-[1.0625rem] hover:decoration-transparent">
          Todas as notícias
        </LinkSeta>
      </div>

      <ul className="mt-6 grid gap-8 sm:mt-8 md:grid-cols-3">
        {noticias.map((noticia, indice) => (
          <Revelar as="li" efeito="subir" key={noticia.slug}>
            <Link
              href={`/noticias/${noticia.slug}`}
              className={cn(
                "group flex h-full flex-col gap-2 border-t-[3px] pt-5",
                CORES[indice % CORES.length],
              )}
            >
              <Rotulo as="span" tracos="nenhum" tom="cinza">
                {dataCurta(noticia.data)}
              </Rotulo>
              <span className="font-titulo text-[clamp(1.125rem,1.53vw,1.375rem)] leading-[1.3] text-tinta underline decoration-transparent decoration-1 underline-offset-4 transition-[text-decoration-color] duration-300 [overflow-wrap:break-word] group-hover:decoration-current">
                {semMarcacao(noticia.titulo)}
              </span>
            </Link>
          </Revelar>
        ))}
      </ul>
    </section>
  );
}
