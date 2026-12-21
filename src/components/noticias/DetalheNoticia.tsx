import { Revelar } from "@/components/animacao";
import { PreviasDePdf } from "@/components/leitor";
import { cn, Container, LinkTexto, renderizarMarcacao, Rotulo, Skeleton, Texto, TextoRico, Titulo } from "@/components/ui";
import { semMarcacao } from "@/lib/noticias/formatar";
import { enfatizarFinal } from "@/lib/texto";
import type { Noticia } from "@/lib/noticias/tipos";
import { CarimboData } from "./CarimboData";
import { CartazAmpliavel } from "./CartazAmpliavel";
import { Compartilhar } from "./Compartilhar";
import { NaMesmaEstante } from "./NaMesmaEstante";

type DetalheNoticiaProps = {
  noticia: Noticia;
  relacionadas: Noticia[];
};

export function DetalheNoticia({ noticia, relacionadas }: DetalheNoticiaProps) {
  const [primeiro = "", ...demais] = noticia.corpo;
  const capitular = primeiro.match(/^[A-Za-zÀ-ÿ]/)?.[0];
  const restoPrimeiro = capitular ? primeiro.slice(1) : primeiro;
  const tituloSimples = semMarcacao(noticia.titulo);

  return (
    <Container>
      <header className="mx-auto flex max-w-[860px] flex-col items-center pt-6 text-center sm:pt-10">
        <Revelar efeito="subir">
          <CarimboData data={noticia.data} />
        </Revelar>
        <Revelar efeito="texto" atraso={100} className="mt-5">
          <Titulo
            as="h1"
            className="text-[clamp(1.375rem,2.75vw_+_0.95rem,3.375rem)] leading-[1.1] font-medium text-wrap"
          >
            {renderizarMarcacao(enfatizarFinal(noticia.titulo))}
          </Titulo>
        </Revelar>
      </header>

      <div
        className="mt-10 grid items-start gap-12 border-b border-linha pb-16 sm:mt-14 sm:pb-20 lg:mt-[94px] lg:grid-cols-[minmax(0,612px)_minmax(0,487px)] lg:justify-between lg:gap-[72px] lg:pb-[120px]"
      >
        <PreviasDePdf>
          <Revelar efeito="subir" className="min-w-0">
            <div className="flex flex-col gap-[1.1em] [overflow-wrap:break-word]">
              <Texto tamanho="leitura" tom="tinta" className="text-[clamp(1rem,0.5vw_+_0.8rem,1.125rem)] leading-[1.7] font-normal">
                {capitular && (
                  <>
                    <span
                      aria-hidden="true"
                      className="float-left mt-[0.1em] mr-[0.14em] font-titulo text-[3.5em] leading-[0.82] text-vinho"
                    >
                      {capitular}
                    </span>
                    <span className="sr-only">{capitular}</span>
                  </>
                )}
                <TextoRico>{restoPrimeiro}</TextoRico>
              </Texto>
              {demais.map((paragrafo, i) => (
                <Texto key={i} tamanho="leitura" tom="tinta" className="text-[clamp(1rem,0.5vw_+_0.8rem,1.125rem)] leading-[1.7] font-normal">
                  <TextoRico>{paragrafo}</TextoRico>
                </Texto>
              ))}
            </div>
            {noticia.anexos && noticia.anexos.length > 0 && (
              <section aria-labelledby="titulo-anexos" className="mt-8 border-t border-linha pt-5">
                <Rotulo as="h2" id="titulo-anexos" tracos="nenhum" tom="cinza">
                  Anexos
                </Rotulo>
                <ul className="mt-2 flex flex-col gap-1.5">
                  {noticia.anexos.map((anexo) => (
                    <li key={anexo.url}>
                      <LinkTexto
                        href={anexo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        sublinhado="sempre"
                        className="font-texto text-base [overflow-wrap:anywhere] sm:text-[1.0625rem]"
                      >
                        {anexo.nome}
                        <span className="sr-only"> (abre em nova aba)</span>
                      </LinkTexto>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            <Compartilhar titulo={tituloSimples} className="mt-6" />
          </Revelar>
        </PreviasDePdf>

        <Revelar
          as="aside"
          efeito="subir"
          atraso={150}
          aria-label="Cartaz da notícia"
          className="mx-auto flex w-full max-w-[487px] flex-col items-start lg:sticky lg:top-24 lg:mx-0"
        >
          <CartazAmpliavel
            imagem={noticia.cartaz}
            titulo={tituloSimples}
            data={noticia.data}
            className="w-full max-w-[436px]"
          />
        </Revelar>
      </div>

      <NaMesmaEstante noticias={relacionadas} />
    </Container>
  );
}

export function EsqueletoDetalhe() {
  return (
    <Container aria-busy="true" aria-label="Carregando notícia">
      <div className="mx-auto flex max-w-[860px] flex-col items-center gap-4 pt-6 sm:pt-10">
        <Skeleton className="h-7 w-28 -rotate-3" />
        <Skeleton className="mt-2 h-[clamp(1.75rem,3.75vw,3.375rem)] w-full" />
        <Skeleton className="h-[clamp(1.75rem,3.75vw,3.375rem)] w-4/5" />
      </div>
      <div className="mt-10 grid gap-12 sm:mt-14 lg:mt-[94px] lg:grid-cols-[minmax(0,612px)_minmax(0,487px)] lg:justify-between lg:gap-[72px]">
        <div className="flex flex-col gap-3">
          {Array.from({ length: 8 }, (_, i) => (
            <Skeleton key={i} className={cn("h-5", i % 4 === 3 ? "w-2/3" : "w-full")} />
          ))}
        </div>
        <Skeleton className="mx-auto aspect-[436/542] w-full max-w-[436px] lg:mx-0" />
      </div>
    </Container>
  );
}
