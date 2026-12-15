import Image from "next/image";
import { Revelar } from "@/components/animacao";
import { dividirPalavras } from "@/components/animacao/dividirPalavras";
import "./missao.css";

export function MissaoBiblioteca() {
  return (
    <section aria-labelledby="titulo-missao" className="px-4 pt-[44px] min-[360px]:px-6 sm:pt-[59px]">
      <Revelar
        efeito="texto"
        className="missao relative mx-auto max-w-[1124px] rounded-[20px] bg-[#efebe4] px-5 pt-[84px] pb-14 text-center sm:rounded-[27px] sm:px-10 sm:pt-[120px] sm:pb-24 lg:pt-[148px] lg:pb-[150px]"
      >
        <span className="missao-selo absolute top-0 left-1/2 block w-[71px] -translate-x-1/2 -translate-y-1/2 sm:w-[95px]">
          <Image src="/ornamentos/selo-bpbl.svg" alt="" width={95} height={122} className="block h-auto w-full" />
        </span>

        <h2
          id="titulo-missao"
          className="missao-rotulo font-titulo text-[15px] leading-6 font-medium tracking-[0.21em] text-vinho uppercase sm:text-[17px]"
        >
          Missão
        </h2>
        <div className="mx-auto mt-8 flex max-w-[961px] flex-col gap-[11px] font-titulo text-[clamp(1.25rem,2.08vw,1.875rem)] leading-[1.1] tracking-[-0.02em] text-pretty text-[#382324] italic sm:mt-[46px]">
          {dividirPalavras(
            <>
              <p>
                Manter, conservar e desenvolver a memória cultural do Estado, promovendo a divulgação da cultura e
                estimulando a prática da leitura.
              </p>
              <p>
                Proporcionar igualdade de acesso para todos, independente de idade, raça, sexo e posição social.
              </p>
            </>,
          )}
        </div>
      </Revelar>
    </section>
  );
}
