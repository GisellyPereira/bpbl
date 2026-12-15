import Link from "next/link";
import { Revelar } from "@/components/animacao";
import { cn, LinkSeta, Titulo } from "@/components/ui";
import { dataCurta, semMarcacao } from "@/lib/noticias/formatar";
import type { Noticia } from "@/lib/noticias/tipos";

const COR_CATEGORIA: Record<string, string> = {
  "novas-aquisicoes": "border-amarelo",
  aviso: "border-vinho",
  comunicado: "border-vinho",
};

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
        <LinkSeta href="/noticias" className="text-base underline decoration-current sm:text-[17px] hover:decoration-transparent">
          Todas as notícias
        </LinkSeta>
      </div>

      <ul className="mt-6 grid gap-8 sm:mt-8 md:grid-cols-3">
        {noticias.map((noticia) => (
          <Revelar as="li" efeito="subir" key={noticia.slug}>
            <Link
              href={`/noticias/${noticia.slug}`}
              className={cn(
                "group flex h-full flex-col gap-2 border-t-[3px] pt-5",
                COR_CATEGORIA[noticia.categoria.slug] ?? "border-marrom",
              )}
            >
              <span className="font-texto text-[12px] tracking-[0.14em] text-cinza uppercase sm:text-[13px]">
                {[noticia.categoria.nome, dataCurta(noticia.data)].filter(Boolean).join(" · ")}
              </span>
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
