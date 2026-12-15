import { Revelar } from "@/components/animacao";
import { Container, Enfase, Rotulo, Texto, Titulo } from "@/components/ui";
import { PilhaAndares } from "./PilhaAndares";

export function Andares() {
  return (
    <section aria-labelledby="titulo-andares" className="bg-areia py-12 sm:py-20 lg:pt-[109px] lg:pb-[72px]">
      <Container>
        <div className="flex flex-col gap-3">
          <Revelar efeito="subir">
            <Rotulo>Serviços e espaços</Rotulo>
          </Revelar>
          <Revelar efeito="texto" atraso={100}>
            <Titulo id="titulo-andares" className="text-[clamp(1.625rem,3.2vw,2.875rem)] leading-[1.2]">
              <span className="font-medium">O prédio,</span> <Enfase>andar por andar</Enfase>
            </Titulo>
          </Revelar>
          <Revelar efeito="subir" atraso={200}>
            <Texto tom="cinza" className="flex items-center gap-2 italic">
              <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 shrink-0 text-vinho">
                <path d="M6 2.5v7.2M6 9.7 4.3 8a1.1 1.1 0 0 0-1.6 1.5l2.8 3.2c.6.7 1.4 1 2.3 1h2.1a2.6 2.6 0 0 0 2.6-2.6V7.6a1 1 0 0 0-2 0M8 7.4V6a1 1 0 0 0-2 0M10 7.6V6.3a1 1 0 0 0-2 0M6 4.6V2.5a1 1 0 1 1 2 0V6" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="lg:hidden">Toque em um andar para ver o que funciona nele.</span>
              <span className="hidden lg:inline">Escolha um andar para ver o que funciona nele.</span>
            </Texto>
          </Revelar>
        </div>

        <PilhaAndares />
      </Container>
    </section>
  );
}
