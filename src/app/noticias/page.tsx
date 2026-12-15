import type { Metadata } from "next";
import "@/components/home/home.css";
import { ListaNoticias } from "@/components/noticias";

export const metadata: Metadata = {
  title: "Notícias | Biblioteca Pública Benedito Leite",
  description:
    "Programação, comunicados e novas aquisições da Biblioteca Pública Benedito Leite, em São Luís.",
};

export default function PaginaNoticias() {
  return <ListaNoticias pagina={1} />;
}
