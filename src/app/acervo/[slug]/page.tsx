import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import "@/components/home/home.css";
import { FichaObra } from "@/components/acervo";
import { AberturaComLivro, CORES_LIVRO, type CorLivro } from "@/components/livros";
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

function corValidaDoLivro(cor: string | undefined): CorLivro | undefined {
  return cor && cor in CORES_LIVRO ? (cor as CorLivro) : undefined;
}

async function Obra({ params, cor }: Pick<ObraProps, "params"> & { cor?: string }) {
  const obra = await buscarObra((await params).slug);
  if (!obra) notFound();
  return <FichaObra obra={obra} cor={cor} />;
}

async function AberturaDaObra({ params, searchParams }: ObraProps) {
  const { cor } = await searchParams;
  const corDaUrl = typeof cor === "string" ? cor : undefined;
  return (
    <AberturaComLivro
      cor={corValidaDoLivro(corDaUrl)}
      rotulo="Abrindo a obra"
      className="mx-auto flex min-h-[min(70svh,560px)] max-w-[1040px] items-center justify-center pt-9 sm:pt-16 lg:pt-[78px]"
    >
      <Suspense fallback={null}>
        <Obra params={params} cor={corDaUrl} />
      </Suspense>
    </AberturaComLivro>
  );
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
        <Suspense fallback={<div className="min-h-[min(70svh,560px)]" />}>
          <AberturaDaObra params={params} searchParams={searchParams} />
        </Suspense>
      </Container>
    </article>
  );
}
