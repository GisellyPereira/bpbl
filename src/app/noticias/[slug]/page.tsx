import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DetalheNoticia, EsqueletoDetalhe } from "@/components/noticias";
import { Container, SetaVoltar } from "@/components/ui";
import { buscarNoticia, listarRelacionadas, listarSlugs, semMarcacao } from "@/lib/noticias";

const PRE_GERADAS = 30;

export async function generateStaticParams() {
  const slugs = (await listarSlugs()).slice(0, PRE_GERADAS);
  return slugs.length ? slugs.map((slug) => ({ slug })) : [{ slug: "sem-noticias" }];
}

export async function generateMetadata({ params }: PageProps<"/noticias/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const noticia = await buscarNoticia(slug);
  if (!noticia) return { title: "Notícia não encontrada | Biblioteca Pública Benedito Leite" };

  const imagem = noticia.cartaz ?? noticia.imagem;
  return {
    title: `${semMarcacao(noticia.titulo)} | Biblioteca Pública Benedito Leite`,
    description: semMarcacao(noticia.resumo),
    openGraph: imagem ? { images: [imagem.src] } : undefined,
  };
}

async function Noticia({ params }: { params: PageProps<"/noticias/[slug]">["params"] }) {
  const { slug } = await params;
  const [noticia, relacionadas] = await Promise.all([buscarNoticia(slug), listarRelacionadas(slug)]);
  if (!noticia) notFound();

  return <DetalheNoticia noticia={noticia} relacionadas={relacionadas} />;
}

export default function PaginaNoticia({ params }: PageProps<"/noticias/[slug]">) {
  return (
    <article className="pb-20 sm:pb-28">
      <Container>
        <Link
          href="/noticias"
          className="group mt-6 inline-flex items-center gap-[0.45em] py-1.5 font-texto text-base font-light text-vinho sm:mt-9 sm:text-[17px]"
        >
          <SetaVoltar className="transition-transform duration-300 ease-out group-hover:-translate-x-1" />
          <span className="underline decoration-transparent underline-offset-4 transition-[text-decoration-color] duration-300 group-hover:decoration-current">
            Voltar
          </span>
        </Link>
      </Container>

      <Suspense fallback={<EsqueletoDetalhe />}>
        <Noticia params={params} />
      </Suspense>
    </article>
  );
}
