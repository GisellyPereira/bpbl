import type { Metadata } from "next";
import { Suspense } from "react";
import "@/components/home/home.css";
import {
  AberturaBiblioteca,
  BibliotecaParaTodos,
  ColecaoJornais,
  DiretoresBiblioteca,
  FotoFachada,
  IntroducaoBiblioteca,
  MissaoBiblioteca,
  RedeDeBibliotecas,
  TextoColunas,
} from "@/components/biblioteca";
import { TEXTO_ACERVO, TEXTO_SERVICOS } from "@/conteudo/pagina-biblioteca";

export const metadata: Metadata = {
  title: "A Biblioteca | Biblioteca Pública Benedito Leite",
  description:
    "História, acervo e serviços da Biblioteca Pública Benedito Leite, aberta ao público em 1831 e instalada na Praça do Panteon, em São Luís.",
};

export default function PaginaBiblioteca() {
  return (
    <>
      <AberturaBiblioteca />
      <IntroducaoBiblioteca />
      <TextoColunas blocos={TEXTO_ACERVO} className="mt-10 sm:mt-[50px]" />
      <FotoFachada />
      <TextoColunas blocos={TEXTO_SERVICOS} className="mt-14 sm:mt-20 lg:mt-[112px]" />
      <RedeDeBibliotecas />
      <ColecaoJornais />
      <Suspense>
        <DiretoresBiblioteca />
      </Suspense>
      <MissaoBiblioteca />
      <BibliotecaParaTodos />
    </>
  );
}
