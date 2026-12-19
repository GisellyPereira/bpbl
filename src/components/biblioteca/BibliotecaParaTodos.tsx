import { Revelar } from "@/components/animacao";
import {
  Container,
  Enfase,
  ImagemCarregavel,
  LinkSeta,
  Subtitulo,
  Texto,
  Titulo,
} from "@/components/ui";

export function BibliotecaParaTodos() {
  return (
    <Container
      as="section"
      aria-labelledby="titulo-para-todos"
      className="grid items-center gap-10 pt-20 pb-20 sm:pt-28 sm:pb-28 lg:pt-[154px] lg:pb-[120px] md:grid-cols-[minmax(0,532fr)_minmax(0,520fr)] md:gap-10 lg:justify-center lg:gap-[clamp(3rem,6vw,88px)] xl:grid-cols-[532px_520px]"
    >
      <Revelar as="figure" efeito="escala" className="mx-auto flex w-full max-w-[600px] flex-col gap-3 md:max-w-none">
        <div className="relative aspect-[532/399] w-full overflow-hidden rounded bg-slot">
          <ImagemCarregavel
            src="/imagens/biblioteca/estantes-acessibilidade.jpg"
            alt="Estantes vermelhas com livros, enfileiradas num salão da Biblioteca"
            fill
            sizes="(min-width: 1280px) 600px, (min-width: 640px) 600px, 92vw"
            classeMoldura="absolute top-[-11.28%] left-[-33.27%] h-[111.28%] w-[137.97%]"
            className="object-cover"
          />
        </div>
        <figcaption>
          <Texto tom="cinza" className="text-[0.8125rem] italic">
            Auditório, com os retratos dos antigos diretores. 193 anos da
            Biblioteca, 2024.
          </Texto>
        </figcaption>
      </Revelar>

      <div className="mx-auto flex w-full max-w-[600px] flex-col items-start gap-4 md:max-w-none">
        <Revelar efeito="texto">
          <Titulo id="titulo-para-todos" className="text-[clamp(1.625rem,3.2vw,2.875rem)] leading-[1.1] text-wrap">
            <span className="font-medium">Uma biblioteca</span> <Enfase>para todos</Enfase>
          </Titulo>
        </Revelar>
        <Revelar efeito="subir" atraso={200} className="flex flex-col gap-4">
          <Subtitulo className="text-[clamp(1rem,1.18vw,1.0625rem)] leading-[1.7] text-[#4f443d]">
            A Benedito Leite foi uma das dez bibliotecas do país contempladas
            pelo projeto Acessibilidade em Bibliotecas Públicas e se tornou
            referência em acessibilidade arquitetônica, atitudinal e
            bibliográfica.
          </Subtitulo>
          <Subtitulo className="text-[clamp(1rem,1.18vw,1.0625rem)] leading-[1.7] text-[#4f443d]">
            Hoje oferece livros em braille e ampliados, audiolivros, filmes com
            recursos de acessibilidade, livros em Libras e computadores com
            sintetizador de voz, numa sala climatizada para até 50 pessoas.
          </Subtitulo>
        </Revelar>
        <Revelar efeito="subir" atraso={350} className="mt-2">
          <LinkSeta href="/acessibilidade" className="text-base decoration-current hover:decoration-transparent sm:text-base">
            Acessar acessibilidade
          </LinkSeta>
        </Revelar>
      </div>
    </Container>
  );
}
