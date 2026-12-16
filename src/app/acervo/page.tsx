import type { Metadata } from "next";
import "@/components/home/home.css";
import { Acervo } from "@/components/acervo";
import { filtrosDaUrl, validarFiltros } from "@/lib/acervo";

export const metadata: Metadata = {
  title: "Acervo Digital | Biblioteca Pública Benedito Leite",
  description:
    "Jornais, manuscritos, leis e obras raras do Maranhão digitalizados pela Biblioteca Pública Benedito Leite, para ler on-line ou baixar em PDF.",
};

export default function PaginaAcervo({ searchParams }: PageProps<"/acervo">) {
  return <Acervo filtros={searchParams.then(filtrosDaUrl).then(validarFiltros)} />;
}
