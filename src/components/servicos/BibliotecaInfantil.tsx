import { Revelar } from "@/components/animacao";
import {
  Botao,
  CabecalhoSecao,
  Container,
  Enfase,
  Rotulo,
  Texto,
} from "@/components/ui";
import { BIBLIOTECA_INFANTIL } from "@/conteudo/servicos";
import { CarrosselListas, type QuadroDoCarrossel } from "./CarrosselListas";

const AUTORES_POR_QUADRO = 7;

const QUADROS: QuadroDoCarrossel[] = [
  {
    rotulo: "Os projetos do ano",
    itens: BIBLIOTECA_INFANTIL.projetos,
    primeiro: 1,
  },
  ...Array.from(
    {
      length: Math.ceil(
        BIBLIOTECA_INFANTIL.autores.length / AUTORES_POR_QUADRO,
      ),
    },
    (_, indice) => ({
      rotulo: "Autores que temos",
      itens: BIBLIOTECA_INFANTIL.autores.slice(
        indice * AUTORES_POR_QUADRO,
        (indice + 1) * AUTORES_POR_QUADRO,
      ),
      primeiro: indice * AUTORES_POR_QUADRO + 1,
    }),
  ),
];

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
            <Texto className="mt-3 max-w-[516px] leading-[1.7]">
              {BIBLIOTECA_INFANTIL.texto}
            </Texto>
            <ul className="mt-5 grid max-w-[527px] grid-cols-[repeat(auto-fit,minmax(min(100%,8.25rem),1fr))] gap-x-1 gap-y-4 sm:mt-6">
              {BIBLIOTECA_INFANTIL.publicos.map((publico) => (
                <li
                  key={publico.nome}
                  className="flex min-w-0 flex-col items-center gap-1.5 px-2 py-3 text-center"
                >
                  <Rotulo
                    as="span"
                    tracos="nenhum"
                    tom="cinza"
                    className="text-[0.5625rem] whitespace-nowrap sm:text-[0.5625rem]"
                  >
                    {publico.chamada}
                  </Rotulo>
                  <span className="font-titulo text-[1.375rem] leading-[1.2] text-vinho min-[360px]:whitespace-nowrap">
                    {publico.destaque}
                    {publico.unidade && ` ${publico.unidade}`}
                  </span>
                  <Texto className="text-xs leading-[1.2] min-[360px]:whitespace-nowrap sm:text-xs">
                    {publico.nome}
                  </Texto>
                </li>
              ))}
            </ul>
            <Botao
              href={BIBLIOTECA_INFANTIL.agendar.href}
              variante="contorno"
              className="mt-5 self-start"
            >
              {BIBLIOTECA_INFANTIL.agendar.rotulo}
            </Botao>
          </div>

          <CarrosselListas quadros={QUADROS} className="lg:pt-[5px]" />
        </Revelar>
      </Container>
    </section>
  );
}
