import { Revelar } from "@/components/animacao";
import { Cartao, Container, Enfase, Texto, Titulo } from "@/components/ui";
import { CIRCULACAO } from "@/conteudo/acessibilidade";
import { CabecalhoEixo } from "./CabecalhoEixo";

export function VisitaECirculacao() {
  return (
    <section id="fisica" aria-labelledby="titulo-fisica" className="scroll-mt-24 pt-20 sm:pt-28 lg:pt-[120px]">
      <Container className="max-w-[1088px]">
        <CabecalhoEixo
          id="titulo-fisica"
          rotulo="01  Acessibilidade física"
          titulo={
            <>
              Visita e <Enfase>circulação</Enfase>
            </>
          }
        >
          Saiba como chegar, se orientar e circular pelos espaços da Biblioteca com autonomia.
        </CabecalhoEixo>

        <ul className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {CIRCULACAO.map((item, indice) => (
            <Revelar as="li" efeito="subir" atraso={(indice % 3) * 90} key={item.titulo} className="flex">
              <Cartao className="flex w-full flex-col gap-3 sm:min-h-[250px] sm:pt-10">
                <Titulo as="h3" tamanho="card" animarPalavras={false} className="italic">
                  {item.titulo}
                </Titulo>
                <Texto tom="cinza" className="text-sm leading-[1.65] sm:text-sm">
                  {item.texto}
                </Texto>
              </Cartao>
            </Revelar>
          ))}
        </ul>
      </Container>
    </section>
  );
}
