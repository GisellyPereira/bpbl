import type { Metadata } from "next";
import {
  AberturaServicos,
  AcervoRaro,
  BibliotecaInfantil,
  Emprestimo,
  LivrosDeServico,
  Normas,
  Visitas,
} from "@/components/servicos";

export const metadata: Metadata = {
  title: "Serviços e espaços | Biblioteca Pública Benedito Leite",
  description:
    "Empréstimo de livros, visitas guiadas, Sala de Estudo em grupo, Telecentro, acervo raro e Biblioteca Infantil: o que a Biblioteca Pública Benedito Leite oferece e como usar.",
};

export default function PaginaServicos() {
  return (
    <>
      <AberturaServicos />
      <Emprestimo />
      <Visitas />
      <LivrosDeServico />
      <AcervoRaro />
      <BibliotecaInfantil />
      <Normas />
    </>
  );
}
