import Link from "next/link";
import { Revelar } from "@/components/animacao";
import { Rotulo, TextoRico, Titulo } from "@/components/ui";
import { semMarcacao } from "@/lib/noticias/formatar";
import type { Noticia } from "@/lib/noticias/tipos";
import { CapaCartaz } from "./CapaCartaz";
import { CarimboData } from "./CarimboData";
import { ResumoAjustado } from "./ResumoAjustado";

export function DestaqueNoticia({ noticia }: { noticia: Noticia }) {
  const href = `/noticias/${noticia.slug}`;
  const imagem = noticia.cartaz ?? noticia.imagem;
  const texto = noticia.chamada ?? (noticia.corpo.join(" ").replace(/\s*\n\s*/g, " ") || noticia.resumo);

  return (
    <article
      aria-labelledby="titulo-destaque"
      className="grid items-center gap-8 border-b border-linha pt-10 pb-12 sm:pt-16 sm:pb-16 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] md:gap-10 lg:grid-cols-[minmax(0,453px)_minmax(0,1fr)] lg:gap-16"
    >
      <Revelar efeito="escala" className="w-full max-w-[453px]">
        <Link href={href} aria-hidden="true" tabIndex={-1} className="group block">
          <CapaCartaz imagem={imagem} sizes="(min-width: 1024px) 440px, (min-width: 768px) 40vw, (min-width: 520px) 440px, 90vw" prioridade />
        </Link>
      </Revelar>

      <div
        data-limite-resumo
        className="flex min-w-0 flex-col items-start md:min-h-0 md:self-stretch md:justify-center md:[contain:size] lg:max-w-[560px]"
      >
        <Revelar efeito="subir" className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-2">
          <Rotulo tracos="nenhum" className="text-[12px] tracking-[0.16em] sm:text-sm sm:tracking-[0.16em]">
            {noticia.categoria.nome}
          </Rotulo>
          <CarimboData data={noticia.data} />
        </Revelar>

        <Revelar efeito="texto" atraso={120} className="mt-4 shrink-0 sm:mt-5">
          <Titulo
            as="h2"
            id="titulo-destaque"
            className="text-[clamp(1.5rem,3.06vw,2.75rem)] leading-[1.15] tracking-normal"
          >
            <Link
              href={href}
              className="underline decoration-transparent decoration-1 underline-offset-[6px] transition-[text-decoration-color] duration-300 hover:decoration-current"
            >
              {semMarcacao(noticia.titulo)}
            </Link>
          </Titulo>
        </Revelar>

        <Revelar efeito="subir" atraso={250} className="mt-4 flex min-h-0 w-full shrink flex-col sm:mt-5">
          <ResumoAjustado className="font-texto text-[clamp(1.0625rem,1.39vw,1.25rem)] leading-[1.55] text-marrom [overflow-wrap:break-word]">
            <TextoRico>{texto}</TextoRico>
          </ResumoAjustado>
        </Revelar>

        <Revelar efeito="subir" atraso={350} className="mt-5 shrink-0">
          <Link
            href={href}
            className="font-texto text-[17px] text-vinho underline decoration-1 underline-offset-[3px] transition-[text-decoration-color] duration-300 hover:decoration-transparent sm:text-lg"
          >
            Ler a notícia
          </Link>
        </Revelar>
      </div>
    </article>
  );
}
