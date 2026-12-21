import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DetalheNoticia, EsqueletoDetalhe } from "@/components/noticias";
import { Container, LinkVoltar } from "@/components/ui";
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
  const titulo = semMarcacao(noticia.titulo);
  const descricao = semMarcacao(noticia.resumo);
  return {
    title: `${titulo} | Biblioteca Pública Benedito Leite`,
    description: descricao,
    openGraph: {
      title: titulo,
      description: descricao,
      type: "article",
      siteName: "Biblioteca Pública Benedito Leite",
      locale: "pt_BR",
      images: imagem ? [imagem.src] : undefined,
    },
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

        <LinkVoltar href="/noticias" className="mt-6 sm:mt-9" />
      </Container>

      <Suspense fallback={<EsqueletoDetalhe />}>
        <Noticia params={params} />
      </Suspense>
    </article>
  );
}
