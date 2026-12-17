import type { Metadata } from "next";
import { Galeria } from "@/components/galeria";
import { filtrosDaGaleria } from "@/lib/galeria";

export const metadata: Metadata = {
  title: "Galeria | Biblioteca Pública Benedito Leite",
  description:
    "Saraus, lançamentos, visitas de escolas e os aniversários da Biblioteca Pública Benedito Leite, contados em fotografias.",
};

export default function PaginaGaleria({ searchParams }: PageProps<"/galeria">) {
  return <Galeria filtros={searchParams.then(filtrosDaGaleria)} />;
}
