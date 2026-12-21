import { Fachada } from "@/components/fachada";
import { Botao, Container, Enfase, Titulo } from "@/components/ui";
import { BIBLIOTECAS_DIGITAIS } from "@/conteudo/navegacao";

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
          Biblioteca{" "}
          <br />
          Benedito <Enfase>Leite</Enfase>
        </Titulo>

        <ul data-entrada className="mt-6 flex flex-wrap justify-center gap-3 [--atraso:450ms] sm:mt-[37px] sm:gap-4">
          {BIBLIOTECAS_DIGITAIS.map((item) => (
            <li key={item.href}>
              <Botao href={item.href} variante="contorno" target="_blank" rel="noopener noreferrer">
                {item.rotulo}
              </Botao>
            </li>
          ))}
        </ul>

        <Fachada atrasoInicial={700} className="mt-12 lg:mt-[56px]" />
      </Container>
    </section>
  );
}
