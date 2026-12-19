import { Revelar } from "@/components/animacao";
import { Cartao, cn, Container, Enfase, ListaContada, Texto, Titulo } from "@/components/ui";
import { LISTAS_DO_ACERVO, NUMEROS_DO_ACERVO } from "@/conteudo/acessibilidade";
import { CabecalhoEixo } from "./CabecalhoEixo";

export function AcervoETecnologia() {
  return (
    <section
      id="bibliografica"
      aria-labelledby="titulo-bibliografica"
      className="scroll-mt-24 pt-20 pb-20 sm:pt-28 sm:pb-28 lg:pt-[176px] lg:pb-[150px]"
    >
      <Container>
        <CabecalhoEixo
          lado
          id="titulo-bibliografica"
          rotulo="03  Acessibilidade bibliográfica"
          titulo={
            <>
              Acervo <Enfase>e tecnologia</Enfase>
            </>
          }
        >
          Livros, filmes, jogos e equipamentos para diferentes formas de ler, aprender e pesquisar. Os números a seguir
          são os publicados pela Biblioteca.
        </CabecalhoEixo>

        <ul className="mt-8 grid grid-cols-[repeat(auto-fit,minmax(min(100%,10.5rem),1fr))] gap-3 sm:gap-4">
          {NUMEROS_DO_ACERVO.map((item, indice) => (
            <Revelar as="li" efeito="subir" atraso={indice * 70} key={item.rotulo} className="flex">
              <Cartao
                className={cn(
                  "flex w-full flex-col gap-1.5 p-5 sm:p-5",
                  indice === 0 && "border-livro-verde bg-livro-verde text-creme",
                )}
              >
                <Titulo
                  as="p"
                  tamanho="bloco"
                  animarPalavras={false}
                  className={indice === 0 ? "text-creme" : "text-vinho"}
                >
                  {item.numero}
                </Titulo>
                <Texto tom="tinta" className={cn("text-[0.9375rem] sm:text-[0.9375rem]", indice === 0 && "text-creme")}>
                  {item.rotulo}
                </Texto>
              </Cartao>
            </Revelar>
          ))}
        </ul>

        <Revelar efeito="subir" className="mt-4 sm:mt-6">
          <Cartao className="flex flex-col gap-1.5 p-5 sm:px-6">
            <Titulo as="h3" tamanho="card" animarPalavras={false}>
              Acervo de livre acesso
            </Titulo>
            <Texto tom="cinza">
              Os livros ficam abaixo de 1,20 m. Livros em formatos acessíveis (tinta e braille) são integrados aos
              acervos de livre acesso, sem ficar restritos ao Setor Braille.
            </Texto>
          </Cartao>
        </Revelar>

        <div className="mt-4 grid items-start gap-4 sm:mt-6 md:grid-cols-2 lg:grid-cols-3">
          {LISTAS_DO_ACERVO.map((lista, indice) => (
            <Revelar efeito="subir" atraso={indice * 100} key={lista.titulo}>
              <Cartao className="flex flex-col gap-3 p-5 sm:px-6">
                <Titulo as="h3" tamanho="card" animarPalavras={false}>
                  {lista.titulo}
                </Titulo>
                <ListaContada itens={lista.itens} className="border-b-0" />
              </Cartao>
            </Revelar>
          ))}
        </div>
      </Container>
    </section>
  );
}
