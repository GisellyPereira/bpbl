import { Revelar } from "@/components/animacao";
import { Botao, Enfase, Subtitulo, Titulo } from "@/components/ui";

export function AcervoHistorico() {
  return (
    <section
      aria-labelledby="titulo-acervo-historico"
      className="mx-auto flex max-w-[720px] flex-col items-center px-6 py-14 text-center sm:py-24 lg:pt-[160px] lg:pb-[165px]"
    >
      <Revelar efeito="texto">
        <Titulo id="titulo-acervo-historico" tamanho="grande">
          Acervo histórico <Enfase>desde</Enfase> <Enfase vinho>1821</Enfase>
        </Titulo>
      </Revelar>
      <Revelar efeito="subir" atraso={350} className="mt-6">
        <Subtitulo tamanho="destaque" tom="cinza" className="max-w-[600px]">
          A segunda biblioteca pública mais antiga do Brasil, com jornais maranhenses, 9.670 obras raras e cerca de mil
          manuscritos. O acesso é livre e gratuito.
        </Subtitulo>
      </Revelar>
      <Revelar efeito="subir" atraso={500} className="mt-8">
        <Botao href="/a-biblioteca" variante="vinho">
          Conheça a história
        </Botao>
      </Revelar>
    </section>
  );
}
