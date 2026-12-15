import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import "@/components/home/home.css";
import { ListaNoticias } from "@/components/noticias";
import { listarNoticias } from "@/lib/noticias";

export async function generateStaticParams() {
  const { totalPaginas } = await listarNoticias(1);
  if (totalPaginas < 2) return [{ pagina: "2" }];
  return Array.from({ length: Math.min(totalPaginas, 10) - 1 }, (_, i) => ({ pagina: String(i + 2) }));
}

export async function generateMetadata({ params }: PageProps<"/noticias/pagina/[pagina]">): Promise<Metadata> {
  const { pagina } = await params;
  return {
    title: `Notícias, página ${pagina} | Biblioteca Pública Benedito Leite`,
  };
}

async function validarPagina(params: PageProps<"/noticias/pagina/[pagina]">["params"]) {
  const { pagina: valor } = await params;
  const pagina = Number(valor);

  if (pagina === 1) redirect("/noticias");
  if (!Number.isInteger(pagina) || pagina < 1) notFound();

  const { totalPaginas } = await listarNoticias(1);
  if (pagina > totalPaginas) notFound();

  return pagina;
}

export default function PaginaNoticiasNumerada({ params }: PageProps<"/noticias/pagina/[pagina]">) {
  return <ListaNoticias pagina={validarPagina(params)} />;
}
