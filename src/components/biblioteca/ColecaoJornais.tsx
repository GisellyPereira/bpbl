import { Revelar } from "@/components/animacao";
import { Botao, Container, Enfase, Subtitulo, Titulo } from "@/components/ui";
import { PilhaLivros } from "./PilhaLivros";

export function ColecaoJornais() {
  return (
    <Container
      as="section"
      aria-labelledby="titulo-jornais"
      className="grid items-center gap-14 overflow-x-clip py-20 sm:py-28 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,524px)] lg:gap-[clamp(3rem,7vw,110px)] lg:pt-[182px] lg:pb-[120px]"
    >
      <Revelar
        efeito="subir"
        className="mx-auto w-full max-w-[506px] md:mx-0 md:justify-self-end"
      >
        <PilhaLivros />
      </Revelar>

      <div className="mx-auto flex max-w-[600px] flex-col items-start gap-5 md:mx-0">
        <Revelar efeito="texto">
          <Titulo id="titulo-jornais" tamanho="bloco" className="max-w-[524px] font-medium">
            A maior coleção de <Enfase>jornais maranhenses</Enfase>
          </Titulo>
        </Revelar>
        <Revelar efeito="subir" atraso={200}>
          <Subtitulo
            tamanho="destaque"
            tom="cinza"
            className="font-extralight text-tinta"
          >
            Do <em>Conciliador do Maranhão</em>, o primeiro jornal da província,
            a <em>O Imparcial</em> e <em>O Estado do Maranhão</em>, passando por
            folhas de Caxias, Alcântara, Codó, Carolina e Barra do Corda. São a
            fonte mais completa desses documentos no Estado, procurada por
            pesquisadores do Brasil e de fora.
          </Subtitulo>
        </Revelar>
        <Revelar efeito="subir" atraso={350} className="mt-2">
          <Botao href="/acervo" variante="contornoVinho">
            Acervo Digital
          </Botao>
        </Revelar>
      </div>
    </Container>
  );
}
