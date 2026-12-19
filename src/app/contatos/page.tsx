import type { Metadata } from "next";
import "@/components/home/home.css";
import { AberturaContatos, CanaisContato, FaixaDados, LocalizacaoContatos } from "@/components/contatos";

export const metadata: Metadata = {
  title: "Contatos | Biblioteca Pública Benedito Leite",
  description:
    "Endereço, horário e canais de atendimento da Biblioteca Pública Benedito Leite: agendamento, renovação de livros, carteirinha, WhatsApp e direção da Biblioteca Infantil.",
};

export default function PaginaContatos() {
  return (
    <>
      <AberturaContatos />
      <FaixaDados />
      <CanaisContato />
      <LocalizacaoContatos />
    </>
  );
}
