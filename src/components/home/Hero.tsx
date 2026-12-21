import { Fachada } from "@/components/fachada";
import { CampoBusca, Enfase, Subtitulo, Titulo } from "@/components/ui";
import { Estante } from "./Estante";
import { PrateleiraCelular } from "./PrateleiraCelular";

export function Hero() {
  return (
    <section
      aria-labelledby="titulo-hero"
      className="entrada relative overflow-x-clip pt-[18px] md:pt-16 lg:pt-[120px]"
    >
      <div className="absolute top-[50px] left-[-8px] hidden origin-top-left scale-[0.55] md:block tablet:scale-[0.7] lg:scale-[0.8] xl:scale-[0.95] estante:scale-[1.15] amplo:scale-[1.3]">
        <Estante lado="esquerda" />
      </div>
      <div className="absolute top-[50px] right-[-3px] hidden origin-top-right scale-[0.55] md:block tablet:scale-[0.7] lg:scale-[0.8] xl:scale-[0.95] estante:scale-[1.15] amplo:scale-[1.3]">
        <Estante lado="direita" />
      </div>

      <PrateleiraCelular />

      <div className="relative z-10 mx-auto flex max-w-[820px] flex-col items-center px-4 text-center min-[360px]:px-6 md:max-w-[560px] lg:max-w-[820px]">
        <Titulo as="h1" id="titulo-hero" tamanho="destaque" className="max-w-[10.5em] [--atraso:250ms]">
          Quase dois séculos guardando a <Enfase>memória</Enfase> do <Enfase>Maranhão</Enfase>
        </Titulo>
        <Subtitulo data-entrada tom="cinza" className="mt-5 max-w-[460px] lg:mt-7 lg:max-w-[560px] [--atraso:800ms]">
          Livros, jornais publicados desde 1821, obras raras e manuscritos. Para consultar na Praça do Panteon ou de
          casa, pelo Acervo Digital.
        </Subtitulo>
        <div data-entrada className="mt-6 w-full max-w-[420px] lg:mt-8 lg:max-w-[560px] [--atraso:950ms]">
          <CampoBusca />
        </div>
      </div>

      <div className="relative left-1/2 mt-[calc(clamp(3.5rem,17.28vw_-_0.55rem,15rem)_+_2.5vw)] w-[150vw] -translate-x-1/2 sm:w-[125vw] lg:w-[min(1298px,118vw)]">
        <div data-entrada="suave" className="relative aspect-[1298/613.475] [--atraso:1100ms]">
          <div className="absolute inset-x-0 top-[-3.91%] opacity-70">
            <Fachada animada={false} etiquetas={false} legenda={false} />
          </div>
        </div>
        <div
          aria-hidden="true"
          className="absolute top-[48%] left-[-22.04%] lg:top-[33%] h-[103.83%] w-[144.07%] bg-[#f4f3ef] blur-[min(154px,10.7vw)]"
        />
      </div>
    </section>
  );
}
