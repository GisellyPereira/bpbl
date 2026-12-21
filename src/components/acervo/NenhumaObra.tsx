import Image from "next/image";
import { NadaEncontrado } from "@/components/ui";

export function NenhumaObra({ indisponivel = false }: { indisponivel?: boolean }) {
  return (
    <NadaEncontrado
      titulo={indisponivel ? "Acervo indisponível" : "Nenhum livro encontrado"}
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
      {indisponivel
        ? "Não foi possível carregar as obras agora. Tente de novo em instantes."
        : "Esse título não foi encontrado, pesquise outro título para continuar sua pesquisa!"}
    </NadaEncontrado>
  );
}
