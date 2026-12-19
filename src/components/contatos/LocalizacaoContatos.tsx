import { Revelar } from "@/components/animacao";
import { MapaBiblioteca } from "@/components/home/MapaBiblioteca";
import { Container, Selo, Texto } from "@/components/ui";
import { APRESENTACAO_CONTATOS } from "@/conteudo/contatos";

export function LocalizacaoContatos() {
  return (
    <section
      id="como-chegar"
      aria-label="Localização da Biblioteca"
      className="scroll-mt-24 pt-20 pb-20 sm:pt-28 sm:pb-28 lg:pt-[144px] lg:pb-[120px]"
    >
      <Container className="max-w-[1088px]">
        <div className="grid overflow-hidden rounded-[12px] md:grid-cols-[minmax(0,498fr)_minmax(0,542fr)]">
          <Revelar
            efeito="subir"
            className="flex flex-col items-center justify-center gap-8 bg-areia px-6 py-12 text-center sm:px-12 sm:py-16"
          >
            <Selo className="relative top-auto left-auto translate-x-0 translate-y-0" />
            <div className="flex max-w-[340px] flex-col gap-5">
              {APRESENTACAO_CONTATOS.map((paragrafo) => (
                <Texto key={paragrafo} tamanho="medio" tom="cinza" className="leading-[1.6] italic">
                  {paragrafo}
                </Texto>
              ))}
            </div>
          </Revelar>
          <Revelar efeito="desfoque" className="relative isolate h-[320px] overflow-hidden sm:h-[420px] md:h-auto md:min-h-[498px]">
            <MapaBiblioteca tom="cinza" />
          </Revelar>
        </div>
      </Container>
    </section>
  );
}
