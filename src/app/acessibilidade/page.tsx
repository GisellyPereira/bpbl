import type { Metadata } from "next";
import "@/components/home/home.css";
import {
  AberturaAcessibilidade,
  AcervoETecnologia,
  AtendimentoEAtividades,
  FormacaoEKit,
  VisitaECirculacao,
} from "@/components/acessibilidade";

export const metadata: Metadata = {
  title: "Acessibilidade | Biblioteca Pública Benedito Leite",
  description:
    "Acessibilidade física, comunicacional e bibliográfica na Biblioteca Pública Benedito Leite: circulação, atendimento, atividades inclusivas, acervo em braille, audiolivros, Libras e tecnologia assistiva.",
};

export default function PaginaAcessibilidade() {
  return (
    <>
      <AberturaAcessibilidade />
      <FormacaoEKit />
      <VisitaECirculacao />
      <AtendimentoEAtividades />
      <AcervoETecnologia />
    </>
  );
}
