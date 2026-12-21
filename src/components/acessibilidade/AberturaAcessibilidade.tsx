import { Revelar } from "@/components/animacao";
import { cn, Container, Enfase, Texto, Titulo } from "@/components/ui";
import { EIXOS, INTRODUCAO_ACESSIBILIDADE } from "@/conteudo/acessibilidade";

export function AberturaAcessibilidade() {
  return (
    <section aria-labelledby="titulo-acessibilidade" className="pt-12 sm:pt-20 lg:pt-[104px]">
      <Container className="flex max-w-[1080px] flex-col items-center text-center">
        <Revelar efeito="texto">
          <Titulo id="titulo-acessibilidade" as="h1" tamanho="destaque">
            Uma biblioteca{" "}
            <br />
            <Enfase>para todos</Enfase>
          </Titulo>
        </Revelar>
        <Revelar efeito="subir" atraso={200} className="mt-6 sm:mt-9">
          <Texto tamanho="medio" tom="cinza" className="max-w-[1015px] leading-[1.75]">
            {INTRODUCAO_ACESSIBILIDADE}
          </Texto>
        </Revelar>

        <Revelar as="nav" efeito="subir" atraso={300} aria-label="Eixos da acessibilidade" className="mt-8 sm:mt-10">
          <ul className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {EIXOS.map((eixo) => (
              <li key={eixo.ancora} className="max-w-full">
                <a
                  href={`#${eixo.ancora}`}
                  className={cn(
                    "flex items-baseline gap-2.5 rounded-[6px] border-l-[6px] bg-papel-claro py-2.5 pr-5 pl-5 max-[300px]:gap-1.5 max-[300px]:px-2.5 shadow-[0_14px_20px_-16px_rgb(42_33_28/0.5)] transition-[translate,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_18px_24px_-16px_rgb(42_33_28/0.55)]",
                    eixo.cor,
                  )}
                >
                  <span className="font-titulo text-sm text-cinza italic">{eixo.numero}</span>
                  <span className="min-w-0 font-titulo text-lg text-tinta [overflow-wrap:anywhere] max-[300px]:text-[0.9375rem] sm:text-xl">{eixo.nome}</span>
                </a>
              </li>
            ))}
          </ul>
        </Revelar>

        <Revelar efeito="subir" atraso={400} className="mt-14 flex flex-col items-center sm:mt-[72px]">
          <Titulo as="p" tamanho="bloco" animarPalavras={false} className="font-medium text-vinho">
            350 títulos
          </Titulo>
          <Texto className="mt-2 max-w-[210px] text-sm leading-[1.75] sm:text-sm">
            Acervo recebido pelo projeto em braille, audiolivros e Libras.
          </Texto>
        </Revelar>
      </Container>
    </section>
  );
}
