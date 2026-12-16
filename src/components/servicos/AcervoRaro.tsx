import { Revelar } from "@/components/animacao";
import { Container, Enfase, LinkSeta, Rotulo, Texto } from "@/components/ui";
import { ACERVO_RARO } from "@/conteudo/servicos";
import { CabecalhoSecao } from "./CabecalhoSecao";

export function AcervoRaro() {
  return (
    <section
      id="acervo-raro"
      aria-labelledby="titulo-acervo-raro"
      className="scroll-mt-16 bg-[linear-gradient(180deg,#f4f1ec_0%,#eee8df_16%,#eee8df_84%,#f4f1ec_100%)] py-20 sm:py-28 lg:py-[150px]"
    >
      <Container className="flex flex-col items-center text-center">
        <CabecalhoSecao id="titulo-acervo-raro" rotulo={ACERVO_RARO.rotulo}>
          Acervo raro,{" "}
          <span className="block">
            <Enfase>com luvas e calma</Enfase>
          </span>
        </CabecalhoSecao>
        <Revelar efeito="subir" className="mt-4 max-w-[600px]">
          <Texto tamanho="medio">{ACERVO_RARO.texto}</Texto>
        </Revelar>
        <ul className="mt-9 grid w-full max-w-[619px] gap-4 sm:grid-cols-2 sm:gap-x-[33px] sm:gap-y-[23px]">
          {ACERVO_RARO.regras.map((regra) => (
            <Revelar
              as="li"
              efeito="subir"
              key={regra.titulo}
              className="flex flex-col gap-1.5 rounded-[4px] border border-tinta/10 bg-[#eee8df] px-[19px] py-[17px]"
            >
              <Rotulo as="span" tracos="nenhum">
                {regra.titulo}
              </Rotulo>
              <Texto>{regra.texto}</Texto>
            </Revelar>
          ))}
        </ul>
        <Revelar efeito="subir" className="mt-9 sm:mt-[44px]">
          <LinkSeta href={ACERVO_RARO.link.href}>
            {ACERVO_RARO.link.rotulo}
          </LinkSeta>
        </Revelar>
      </Container>
    </section>
  );
}
