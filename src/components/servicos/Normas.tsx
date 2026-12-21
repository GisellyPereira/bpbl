import { Revelar } from "@/components/animacao";
import { PreviaPdf } from "@/components/leitor";
import { CapaFlutuante } from "@/components/livros";
import {
  CabecalhoSecao,
  Container,
  Enfase,
  LinkSeta,
  Rotulo,
  Texto,
  Titulo,
} from "@/components/ui";
import { NORMAS, REGULAMENTO } from "@/conteudo/servicos";
import { CantoSimples } from "./Ornamentos";

function Regulamento() {
  const capa = (
    <CapaFlutuante cor="vinho">
      <span className="absolute top-1/2 left-[calc(50%+1.5px)] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center whitespace-nowrap">
        <span className="pl-[0.14em] font-texto text-[5cqw] tracking-[0.14em] text-livro-amarelo uppercase sm:pl-[0.18em] sm:text-[4cqw] sm:tracking-[0.18em]">
          — {REGULAMENTO.portaria} —
        </span>
        <span className="mt-[4cqw] font-titulo text-[9.6cqw] leading-[1.22] text-[#fbf6ec]">
          Regulamento{" "}
          <br />
          <em className="text-livro-amarelo italic">Interno</em>
        </span>
      </span>
    </CapaFlutuante>
  );

  return (
    <Revelar
      efeito="subir"
      className="mx-auto flex w-full max-w-[280px] flex-col items-center text-center"
    >
      <PreviaPdf
        pdf={REGULAMENTO.documento.arquivo}
        titulo={REGULAMENTO.documento.titulo}
        detalhes={`${REGULAMENTO.portaria} · PDF`}
        cor="vinho"
      >
        <a
          href={REGULAMENTO.documento.arquivo}
          className="group block w-[170px] sm:w-[240px]"
          tabIndex={-1}
          aria-hidden="true"
        >
          {capa}
        </a>
        <Rotulo tracos="nenhum" tom="cinza" className="mt-6">
          Documento oficial · PDF
        </Rotulo>
        <LinkSeta href={REGULAMENTO.documento.arquivo} className="mt-1">
          Abrir o regulamento completo
        </LinkSeta>
      </PreviaPdf>
    </Revelar>
  );
}

export function Normas() {
  return (
    <section
      id="normas"
      aria-labelledby="titulo-normas"
      className="scroll-mt-16 pt-20 pb-16 sm:pt-[100px] sm:pb-24"
    >
      <Container>
        <CabecalhoSecao id="titulo-normas" rotulo="Normas">
          Antes de vir, <Enfase>as regras da casa</Enfase>
        </CabecalhoSecao>
        <div className="mx-auto mt-12 grid max-w-[1076px] items-start gap-12 sm:mt-[82px] lg:grid-cols-[280px_1fr] lg:gap-12">
          <Regulamento />
          <ul className="grid gap-5 sm:grid-cols-2">
            {NORMAS.map((norma) => (
              <Revelar
                as="li"
                efeito="subir"
                key={norma.titulo}
                className="relative flex flex-col gap-1 bg-[#fdfbf6] px-6 pt-6 pb-6 text-[#c9b27a] sm:px-7 sm:pt-[26px] sm:pb-7 shadow-[0_14px_22px_-14px_#2a201b59,0_1px_0_#2a201b0d]"
              >
                <CantoSimples className="top-2 left-2 size-4" />
                <CantoSimples className="right-2 bottom-2 size-4 rotate-180" />
                <Rotulo as="span" tracos="nenhum" tom="cinza">
                  {norma.onde}
                </Rotulo>
                <Titulo
                  as="h3"
                  tamanho="card"
                  animarPalavras={false}
                  className="text-vinho italic"
                >
                  {norma.titulo}
                </Titulo>
                <Texto className="pt-0.5">{norma.texto}</Texto>
              </Revelar>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
