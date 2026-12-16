import { Revelar } from "@/components/animacao";
import { cn, Container, Enfase, Rotulo, Texto, Titulo } from "@/components/ui";
import { VISITAS } from "@/conteudo/servicos";
import { CabecalhoSecao } from "./CabecalhoSecao";
import { semQuebrarHifen } from "./semQuebra";

const classeLink =
  "self-start font-texto text-[15px] break-all text-vinho underline decoration-vinho/40 underline-offset-4 transition-[text-decoration-color] duration-300 hover:decoration-vinho sm:text-base";

function Ingresso({
  visita,
  numero,
}: {
  visita: (typeof VISITAS)[number];
  numero: number;
}) {
  return (
    <article className="relative flex flex-col overflow-hidden rounded-[6px] bg-[#fdfbf6] shadow-[0_14px_28px_-18px_#2a201b59,0_1px_0_#2a201b0d] transition-[translate,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_20px_32px_-18px_#2a201b66,0_1px_0_#2a201b0d] sm:flex-row">
      <div className="flex shrink-0 flex-col items-center justify-center gap-1 border-b border-dashed border-[#2a201b2e] bg-[#efe9df] px-6 py-5 text-center sm:w-[210px] sm:border-r sm:border-b-0 sm:py-7">
        <Rotulo as="span" tracos="nenhum" tom="cinza">
          Visita
        </Rotulo>
        <Titulo
          as="span"
          tamanho="card"
          animarPalavras={false}
          className="text-vinho italic"
        >
          {visita.tipo}
        </Titulo>
        <Texto tom="cinza">{visita.quando}</Texto>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2 px-6 pt-6 pb-7 sm:px-9 sm:py-7">
        <Titulo
          as="h3"
          tamanho="card"
          animarPalavras={false}
          className="pr-12 italic"
        >
          {visita.titulo}
        </Titulo>
        <Texto>{semQuebrarHifen(visita.texto)}</Texto>
        <a href={visita.acao.href} className={classeLink}>
          {visita.acao.rotulo}
        </a>
      </div>
      <Rotulo
        as="span"
        tracos="nenhum"
        tom="cinza"
        className="absolute top-4 right-6"
      >
        Nº {String(numero).padStart(2, "0")}
      </Rotulo>
    </article>
  );
}

export function Visitas() {
  return (
    <section
      id="visitas"
      aria-labelledby="titulo-visitas"
      className="scroll-mt-24 pt-10 pb-20 sm:pb-28 lg:pb-[150px]"
    >
      <Container>
        <CabecalhoSecao id="titulo-visitas" rotulo="Visitas">
          Venha conhecer, <Enfase>com hora marcada</Enfase>
        </CabecalhoSecao>
        <ol className="mx-auto mt-10 flex max-w-[1000px] flex-col gap-[22px] sm:mt-[52px]">
          {VISITAS.map((visita, indice) => (
            <Revelar
              as="li"
              efeito="subir"
              key={visita.titulo}
              className={cn(indice === 1 && "md:pl-20")}
            >
              <Ingresso visita={visita} numero={indice + 1} />
            </Revelar>
          ))}
        </ol>
      </Container>
    </section>
  );
}
