import { Revelar } from "@/components/animacao";
import { Container, Enfase, TextoRecolhivel, Titulo } from "@/components/ui";
import { INTRODUCAO } from "@/conteudo/pagina-biblioteca";

export function IntroducaoBiblioteca() {
  const capitular = INTRODUCAO.charAt(0);

  return (
    <section
      aria-labelledby="titulo-introducao"
      className="pt-12 sm:pt-16 lg:pt-[72px]"
    >
      <Container className="max-w-[1079px]">
        <Revelar efeito="texto">
          <Titulo
            id="titulo-introducao"
            tamanho="chamada"
            className="mx-auto max-w-[854px] text-center"
          >
            Criada em <Enfase>1829</Enfase> por intelectuais que queriam provar
            que, nesta terra, se <Enfase>valorizava</Enfase> o pensamento e a{" "}
            <Enfase>arte</Enfase>
          </Titulo>
        </Revelar>

        <Revelar
          efeito="escala"
          atraso={200}
          className="mx-auto mt-6 h-0.5 w-[min(261px,50%)] bg-linha sm:mt-[31px]"
        />
      </Container>

      <Container className="mt-12 max-w-[1161px] sm:mt-16 lg:mt-[110px]">
        <TextoRecolhivel altura="16rem">
          <Revelar efeito="subir" atraso={300}>
            <p className="font-texto text-base leading-[1.375] font-light text-tinta hyphens-auto min-[480px]:text-justify [overflow-wrap:break-word]">
              <span
                aria-hidden="true"
                className="float-left mt-[0.04em] mr-[0.08em] font-titulo text-[4.4em] leading-[0.8] text-vinho"
              >
                {capitular}
              </span>
              <span className="sr-only">{capitular}</span>
              {INTRODUCAO.slice(1)}
            </p>
          </Revelar>
        </TextoRecolhivel>
      </Container>
    </section>
  );
}
