import Image from "next/image";

export function NenhumaObra() {
  return (
    <div className="mx-auto flex max-w-[396px] flex-col items-center pt-6 text-center sm:pt-[84px]">
      <Image
        src="/imagens/acervo/nenhum-livro.svg"
        alt=""
        width={125}
        height={188}
        className="h-auto w-[78px] sm:w-[125px]"
      />
      <h2 className="mt-5 font-titulo text-[clamp(1.875rem,4.2vw,3.75rem)] leading-[0.87] font-medium text-tinta sm:mt-6">
        Nenhum livro encontrado
      </h2>
      <p className="mt-4 max-w-[300px] font-texto text-[15px] leading-[1.35] font-extralight text-[#7d746f] sm:mt-5 sm:max-w-[243px] sm:text-[14.6px] sm:leading-[0.94]">
        Esse título não foi encontrado, pesquise outro título para continuar sua pesquisa!
      </p>
    </div>
  );
}
