import { Revelar } from "@/components/animacao";
import { Container, Enfase, Rotulo, Texto, Titulo } from "@/components/ui";
import { BIBLIOTECA_INFANTIL } from "@/conteudo/servicos";
import { CabecalhoSecao } from "./CabecalhoSecao";

export function BibliotecaInfantil() {
  return (
    <section
      id="infantil"
      aria-labelledby="titulo-infantil"
      className="scroll-mt-16 py-10 sm:py-[40px]"
    >
      <Container className="lg:max-w-[1440px] lg:px-[72px]">
        <Revelar
          efeito="subir"
          className="grid gap-10 rounded-[20px] bg-amarelo-claro px-5 py-9 min-[400px]:px-7 sm:rounded-[28px] sm:p-12 lg:grid-cols-[516fr_588fr] lg:gap-12 lg:p-[72px]"
        >
          <div className="flex flex-col">
            <CabecalhoSecao
              id="titulo-infantil"
              rotulo={BIBLIOTECA_INFANTIL.rotulo}
              centralizado={false}
            >
              Biblioteca Infantil e Juvenil <Enfase>Viriato Corrêa</Enfase>
            </CabecalhoSecao>
            <Texto tamanho="medio" className="mt-3">
              {BIBLIOTECA_INFANTIL.texto}
            </Texto>
            <ul className="mt-6 grid grid-cols-2 grid-rows-[auto_auto_auto] gap-x-3 gap-y-1 sm:gap-x-4">
              {BIBLIOTECA_INFANTIL.publicos.map((publico) => (
                <li
                  key={publico.nome}
                  className="row-span-3 grid grid-rows-subgrid items-end justify-items-center py-2 text-center sm:px-4 sm:py-5"
                >
                  <Rotulo
                    as="span"
                    tracos="nenhum"
                    tom="cinza"
                    className="text-balance"
                  >
                    {publico.chamada}
                  </Rotulo>
                  <Titulo
                    as="span"
                    tamanho="card"
                    animarPalavras={false}
                    className="whitespace-nowrap text-vinho"
                  >
                    {publico.faixa} <em className="italic">anos</em>
                  </Titulo>
                  <Texto className="self-start text-balance">
                    {publico.nome}
                  </Texto>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:pt-[5px]">
            <Rotulo tracos="nenhum">Os projetos do ano</Rotulo>
            <ol className="mt-3.5">
              {BIBLIOTECA_INFANTIL.projetos.map((projeto, indice) => (
                <li
                  key={projeto}
                  className="flex items-baseline gap-3 border-t border-tinta/8 py-[9px] sm:gap-3.5 sm:py-[11px]"
                >
                  <Rotulo
                    as="span"
                    tracos="nenhum"
                    tom="cinza"
                    className="w-6 shrink-0"
                  >
                    {String(indice + 1).padStart(2, "0")}
                  </Rotulo>
                  <Texto tamanho="medio" tom="tinta" className="italic">
                    {projeto}
                  </Texto>
                </li>
              ))}
            </ol>
          </div>
        </Revelar>
      </Container>
    </section>
  );
}
