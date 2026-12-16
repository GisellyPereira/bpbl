import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import "@/components/home/home.css";
import { EsqueletoFicha, FichaObra } from "@/components/acervo";
import { Container, LinkVoltar } from "@/components/ui";
import { buscarObra, listarAcervo } from "@/lib/acervo";

export async function generateStaticParams() {
  const { itens } = await listarAcervo();
  return itens.length ? itens.map((obra) => ({ slug: obra.slug })) : [{ slug: "sem-obras" }];
}

export async function generateMetadata({ params }: PageProps<"/acervo/[slug]">): Promise<Metadata> {
  const obra = await buscarObra((await params).slug);
  if (!obra) return { title: "Obra não encontrada | Biblioteca Pública Benedito Leite" };
  return {
    title: `${obra.tituloCompleto} | Acervo Digital | Biblioteca Pública Benedito Leite`,
    description:
      obra.descricao ??
      `${obra.tituloCompleto}${obra.categoria ? `, ${obra.categoria.nome}` : ""}: leia on-line ou baixe em PDF no Acervo Digital da Biblioteca Pública Benedito Leite.`,
  };
}

type ObraProps = Pick<PageProps<"/acervo/[slug]">, "params" | "searchParams">;

async function Obra({ params, searchParams }: ObraProps) {
  const [{ slug }, { cor }] = await Promise.all([params, searchParams]);
  const obra = await buscarObra(slug);
  if (!obra) notFound();
  return <FichaObra obra={obra} cor={typeof cor === "string" ? cor : undefined} />;
}

export default function PaginaObra({ params, searchParams }: PageProps<"/acervo/[slug]">) {
  return (
    <article className="pb-10 sm:pb-24">
      <Container>
        <div className="mx-auto max-w-[1040px]">
          <LinkVoltar href="/acervo" className="mt-[22px] sm:mt-[52px]" />
        </div>
      </Container>

      <Container>
        <Suspense fallback={<EsqueletoFicha />}>
          <Obra params={params} searchParams={searchParams} />
        </Suspense>
      </Container>
    </article>
  );
}
