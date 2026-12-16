import { Revelar } from "@/components/animacao";
import {
  Botao,
  Container,
  Enfase,
  Rotulo,
  Subtitulo,
  Titulo,
} from "@/components/ui";
import { LombadasAcervo } from "./LombadasAcervo";

export function AcervoDigital() {
  return (
    <Container
      as="section"
      aria-labelledby="titulo-acervo-digital"
      className="relative z-10"
    >
      <Revelar
        efeito="subir"
        className="flex flex-col items-center gap-3.5 overflow-hidden rounded-[20px] bg-amarelo-claro px-4 pt-9 text-center min-[360px]:px-6 sm:rounded-[28px] sm:pt-16"
      >
        <Revelar efeito="subir" atraso={150}>
          <Rotulo>Acervo Digital</Rotulo>
        </Revelar>
        <Revelar efeito="texto" atraso={250}>
          <Titulo id="titulo-acervo-digital">
            Do Império ao século XX, <Enfase vinho>em PDF.</Enfase>
          </Titulo>
        </Revelar>
        <Revelar efeito="subir" atraso={500}>
          <Subtitulo className="max-w-[520px]">
            Jornais da província, relatórios de governo, peças de teatro,
            estudos e manuscritos digitalizados pela Biblioteca, abertos a
            qualquer pessoa.
          </Subtitulo>
        </Revelar>
        <Revelar efeito="subir" atraso={650} className="mt-5">
          <Botao href="/acervo">Entrar no Acervo Digital</Botao>
        </Revelar>
        <div className="mt-7 w-full [container-type:inline-size] sm:mt-[60px]">
          <LombadasAcervo />
        </div>
      </Revelar>
    </Container>
  );
}
