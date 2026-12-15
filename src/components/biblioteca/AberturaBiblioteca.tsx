import { Fachada } from "@/components/fachada";
import { Container, Enfase, Titulo } from "@/components/ui";

export function AberturaBiblioteca() {
  return (
    <section
      aria-labelledby="titulo-biblioteca"
      className="entrada pt-14 lg:pt-[64px]"
    >
      <Container className="flex max-w-[1308px] flex-col items-center">
        <Titulo
          as="h1"
          id="titulo-biblioteca"
          tamanho="grande"
          className="text-center text-[clamp(1.5rem,3.5vw_+_1.3rem,4.375rem)] leading-[0.96] tracking-[-0.054em] [--atraso:150ms]"
        >
          Biblioteca
          <br />
          Benedito <Enfase>Leite</Enfase>
        </Titulo>

        <Fachada atrasoInicial={700} className="mt-16 lg:mt-[72px]" />
      </Container>
    </section>
  );
}
