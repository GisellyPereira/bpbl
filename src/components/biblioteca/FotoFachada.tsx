import Image from "next/image";
import { Revelar } from "@/components/animacao";
import { Container, Texto } from "@/components/ui";

const LEMA = "Manter, conservar e desenvolver a memória cultural do Estado";

export function FotoFachada() {
  return (
    <figure className="relative mt-20 sm:mt-28 lg:mt-[120px]">
      <Revelar
        efeito="desfoque"
        className="relative h-[clamp(180px,42.85vw,617px)] overflow-hidden bg-white"
      >
        <Image
          src="/imagens/biblioteca/fachada-hoje.svg"
          alt="Fachada da Biblioteca Pública Benedito Leite, com o pórtico de colunas e a cúpula, vista da Praça do Panteon"
          fill
          unoptimized
          sizes="100vw"
          className="object-cover"
        />
      </Revelar>

      <p
        aria-hidden="true"
        className="absolute top-0 left-[84.75%] w-[min(23.43%,337px)] -translate-x-1/2 -translate-y-1/2 rotate-[3.07deg] text-center font-manuscrito text-[clamp(1.125rem,2.78vw,2.5rem)] leading-[0.85] text-pretty text-vinho max-sm:hidden"
      >
        {LEMA}
      </p>
      <p
        aria-hidden="true"
        className="absolute top-[clamp(180px,42.85vw,617px)] left-[34.65%] w-[min(29.38%,423px)] -translate-x-1/2 -translate-y-1/2 -rotate-[3.07deg] text-center font-manuscrito text-[clamp(1.125rem,2.78vw,2.5rem)] leading-[0.85] text-pretty text-vinho max-sm:hidden"
      >
        {LEMA}
      </p>

      <Container
        as="figcaption"
        className="max-w-none pt-2 text-right sm:px-[29px]"
      >
        <Texto tom="cinza" className="text-sm font-light italic">
          A fachada hoje. Foto: Serrafotos, Wikimedia Commons (CC0).
        </Texto>
      </Container>
    </figure>
  );
}
