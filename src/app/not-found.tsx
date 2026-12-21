import type { Metadata } from "next";
import Image from "next/image";
import { Botao, Container, NadaEncontrado } from "@/components/ui";

export const metadata: Metadata = {
  title: "Página não encontrada | Biblioteca Pública Benedito Leite",
};

export default function PaginaNaoEncontrada() {
  return (
    <Container as="section" className="flex flex-col items-center gap-8 py-20 sm:py-28">
      <NadaEncontrado
        titulo="Página não encontrada"
        nivel="h1"
        ilustracao={
          <Image
            src="/imagens/acervo/nenhum-livro.svg"
            alt=""
            width={125}
            height={188}
            className="h-auto w-[78px] sm:w-[125px]"
          />
        }
      >
        O endereço pode ter mudado ou não existe mais. Volte para o início e continue navegando.
      </NadaEncontrado>
      <Botao href="/" variante="vinho">
        Voltar para o início
      </Botao>
    </Container>
  );
}
