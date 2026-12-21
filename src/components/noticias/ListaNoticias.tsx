import { Suspense } from "react";
import { Revelar } from "@/components/animacao";
import { AvisoSemDados, Container, Enfase, Paginacao, Skeleton, Titulo } from "@/components/ui";
import { buscarDestaque, listarAquisicoes, listarNoticias, NOTICIAS_POR_PAGINA } from "@/lib/noticias";
import { DestaqueNoticia } from "./DestaqueNoticia";
import { EstanteAquisicoes } from "./EstanteAquisicoes";
import { ItemNoticia } from "./ItemNoticia";

export function hrefPagina(pagina: number) {
  return pagina <= 1 ? "/noticias#noticias" : `/noticias/pagina/${pagina}#noticias`;
}

function TituloSecao() {
  return (
    <Revelar efeito="texto">
      <Titulo id="titulo-lista-noticias" className="text-[clamp(1.625rem,3.2vw,2.875rem)] leading-[1.17]">
        <span className="font-medium">Programação</span> <Enfase vinho>e notícias</Enfase>
      </Titulo>
    </Revelar>
  );
}

const classeSecao = "scroll-mt-[-24px] pt-12 sm:scroll-mt-[-40px] sm:pt-16 lg:scroll-mt-2 lg:pt-[82px]";

async function ConteudoLista({ pagina: paginaPromessa }: { pagina: number | Promise<number> }) {
  const pagina = await paginaPromessa;
  const [{ itens, totalPaginas }, destaque] = await Promise.all([
    listarNoticias(pagina),
    pagina === 1 ? buscarDestaque() : null,
  ]);

  return (
    <>
      {destaque && (
        <div className="mt-6 sm:mt-8">
          <DestaqueNoticia noticia={destaque} />
        </div>
      )}

      <section id="noticias" aria-labelledby="titulo-lista-noticias" className={classeSecao}>
        <TituloSecao />

        {itens.length ? (
          <ul className="mt-6 sm:mt-[45px]">
            {itens.map((noticia) => (
              <Revelar as="li" efeito="subir" key={noticia.slug}>
                <ItemNoticia noticia={noticia} italico />
              </Revelar>
            ))}
          </ul>
        ) : (
          <AvisoSemDados titulo="Notícias indisponíveis" className="mt-8">
            Não foi possível carregar as notícias agora. Tente de novo em instantes.
          </AvisoSemDados>
        )}

        <Revelar efeito="subir">
          <Paginacao
            pagina={pagina}
            totalPaginas={totalPaginas}
            href={hrefPagina}
            rotulo="Páginas de notícias"
            className="pt-12 sm:pt-16"
          />
        </Revelar>
      </section>
    </>
  );
}

export function EsqueletoItens({ quantidade, className }: { quantidade: number; className?: string }) {
  return (
    <ul aria-hidden="true" className={className}>
      {Array.from({ length: quantidade }, (_, i) => (
        <li
          key={i}
          className="grid grid-cols-[64px_minmax(0,1fr)] items-center gap-x-3 border-b border-linha py-6 min-[360px]:grid-cols-[88px_minmax(0,1fr)] min-[360px]:gap-x-5 sm:grid-cols-[142px_minmax(0,1fr)] sm:gap-x-9"
        >
          <Skeleton className="aspect-square w-full" />
          <span className="flex flex-col gap-2.5">
            <Skeleton className="h-3 w-28" />
            <Skeleton className="h-6 w-[min(100%,28rem)]" />
            <Skeleton className="hidden h-4 w-[min(100%,36rem)] sm:block" />
          </span>
        </li>
      ))}
    </ul>
  );
}

function EsqueletoLista() {
  return (
    <section aria-busy="true" aria-label="Carregando notícias" className={classeSecao}>
      <TituloSecao />
      <EsqueletoItens quantidade={NOTICIAS_POR_PAGINA} className="mt-6 sm:mt-[45px]" />
    </section>
  );
}

async function Estante() {
  const aquisicoes = await listarAquisicoes();
  return <EstanteAquisicoes aquisicoes={aquisicoes} />;
}

export function ListaNoticias({ pagina }: { pagina: number | Promise<number> }) {
  return (
    <div className="pb-20 sm:pb-28">
      <Container>
        <Revelar efeito="texto" className="pt-12 sm:pt-16 lg:pt-[82px]">
          <Titulo
            as="h1"
            className="mx-auto text-center text-[clamp(1.75rem,3.2vw_+_0.9rem,3.75rem)] leading-[1.05] font-medium"
          >
            O que acontece{" "}
            <br />
            <Enfase>na Biblioteca</Enfase>
          </Titulo>
        </Revelar>

        <Suspense fallback={<EsqueletoLista />}>
          <ConteudoLista pagina={pagina} />
        </Suspense>
      </Container>

      <Suspense fallback={<EstanteAquisicoes />}>
        <Estante />
      </Suspense>
    </div>
  );
}
