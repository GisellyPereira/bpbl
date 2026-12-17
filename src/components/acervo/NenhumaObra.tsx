import Image from "next/image";
import { NadaEncontrado } from "@/components/ui";

export function NenhumaObra() {
  return (
    <NadaEncontrado
      titulo="Nenhum livro encontrado"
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
      Esse título não foi encontrado, pesquise outro título para continuar sua pesquisa!
    </NadaEncontrado>
  );
}
