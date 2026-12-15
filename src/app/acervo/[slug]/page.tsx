import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import "@/components/home/home.css";
import { EsqueletoFicha, FichaObra } from "@/components/acervo";
import { Container, SetaVoltar } from "@/components/ui";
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
          <Link
            href="/acervo"
            className="group mt-[22px] inline-flex items-center gap-[0.45em] py-1.5 font-texto text-base font-light text-vinho sm:mt-[52px] sm:text-[17px]"
          >
            <SetaVoltar className="transition-transform duration-300 ease-out group-hover:-translate-x-1" />
            <span className="underline decoration-transparent underline-offset-4 transition-[text-decoration-color] duration-300 group-hover:decoration-current">
              Voltar
            </span>
          </Link>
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
