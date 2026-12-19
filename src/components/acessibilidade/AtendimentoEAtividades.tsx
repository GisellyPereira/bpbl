import { Revelar } from "@/components/animacao";
import { Cartao, Container, Enfase, ListaMarcada, Titulo } from "@/components/ui";
import { APOIO_AO_PUBLICO, ATIVIDADES_INCLUSIVAS } from "@/conteudo/acessibilidade";
import { CabecalhoEixo } from "./CabecalhoEixo";

const BLOCOS = [
  { titulo: "Apoio ao público", itens: APOIO_AO_PUBLICO },
  { titulo: "Atividades inclusivas", itens: ATIVIDADES_INCLUSIVAS },
];

export function AtendimentoEAtividades() {
  return (
    <section
      id="comunicacional"
      aria-labelledby="titulo-comunicacional"
      className="scroll-mt-24 pt-20 sm:pt-28 lg:pt-[160px]"
    >
      <Container>
        <CabecalhoEixo
          lado
          id="titulo-comunicacional"
          rotulo="02  Acessibilidade comunicacional"
          titulo={
            <>
              Atendimento <Enfase>e atividades</Enfase>
            </>
          }
        >
          Encontre os serviços de apoio e as ações inclusivas para crianças, jovens e adultos, com ou sem deficiência.
        </CabecalhoEixo>

        <div className="mt-8 grid gap-5 md:grid-cols-2 md:gap-[18px]">
          {BLOCOS.map((bloco, indice) => (
            <Revelar efeito="subir" atraso={indice * 120} key={bloco.titulo} className="flex">
              <Cartao tom="areia" className="flex w-full flex-col gap-4">
                <Titulo as="h3" tamanho="card" animarPalavras={false}>
                  {bloco.titulo}
                </Titulo>
                <ListaMarcada itens={bloco.itens} className="gap-3" />
              </Cartao>
            </Revelar>
          ))}
        </div>

        <Revelar
          efeito="subir"
          className="mt-20 flex flex-col gap-3 rounded-[12px] bg-livro-verde px-6 py-6 text-creme sm:mt-28 md:flex-row md:items-center md:gap-10 md:px-8 lg:mt-[136px]"
        >
          <p className="max-w-[220px] shrink-0 font-texto text-xs font-semibold tracking-[0.12em] uppercase">
            Exposição permanente e itinerante
          </p>
          <p className="font-titulo text-xl leading-[1.3] sm:text-[1.625rem]">
            Biblioteca Pública Benedito Leite: Informação com Acessibilidade
          </p>
        </Revelar>
      </Container>
    </section>
  );
}
