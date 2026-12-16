import { Suspense } from "react";
import { Revelar } from "@/components/animacao";
import { Container, Enfase, Paginacao, Skeleton, Titulo } from "@/components/ui";
import { buscarCategoria, listarCategorias, obrasDoAcervo, type FiltrosAcervo } from "@/lib/acervo";
import { BuscaAcervo } from "./BuscaAcervo";
import { enderecoDoAcervo } from "./endereco";
import { EsqueletoGrade, GradeObras } from "./GradeObras";
import { NenhumaObra } from "./NenhumaObra";
import { EsqueletoNumeros, NumerosAcervo } from "./NumerosAcervo";
import { RolarParaAncora } from "./RolarParaAncora";
import { ResultadosEmEspera, TransicaoAcervo } from "./TransicaoAcervo";

type AcervoProps = {
  filtros: Promise<FiltrosAcervo>;
};

async function Busca({ filtros }: AcervoProps) {
  const { busca = "", categoria } = await filtros;
  return <BuscaAcervo busca={busca} categoria={categoria} categorias={await listarCategorias()} />;
}

function EsqueletoBusca() {
  return <Skeleton className="mx-auto h-[46px] w-full max-w-[780px] rounded-[10px] sm:h-[58px]" />;
}

const DESCRICAO_GERAL =
  "Jornais, manuscritos, leis e obras raras guardados pela Biblioteca Pública Benedito Leite, digitalizados para ler on-line ou baixar em PDF.";

async function Descricao({ filtros }: AcervoProps) {
  const { busca, categoria: slug } = await filtros;
  const categoria = await buscarCategoria(slug);
  if (busca) {
    const onde = categoria ? ` em ${categoria.nome}` : "";
    return <>Resultado da pesquisa por “{busca}”{onde} nas obras digitalizadas da Biblioteca Pública Benedito Leite.</>;
  }
  if (categoria) {
    return <>Obras da categoria {categoria.nome}, guardadas pela Biblioteca Pública Benedito Leite e digitalizadas para ler on-line ou baixar em PDF.</>;
  }
  return DESCRICAO_GERAL;
}

async function Numeros({ filtros }: AcervoProps) {
  const { busca, categoria } = await filtros;
  return (
    <Suspense key={enderecoDoAcervo({ busca, categoria })} fallback={<EsqueletoNumeros />}>
      <NumerosAcervo filtros={filtros} />
    </Suspense>
  );
}

async function Resultados({ filtros: filtrosDaUrl }: AcervoProps) {
  const filtros = await filtrosDaUrl;
  const { itens, pagina, totalPaginas } = await obrasDoAcervo(filtros);

  return (
    <>
      <RolarParaAncora key={enderecoDoAcervo(filtros)} />
      {itens.length ? (
        <>
          <GradeObras obras={itens} />
          <Revelar efeito="subir">
            <Paginacao
              pagina={pagina}
              totalPaginas={totalPaginas}
              href={(numero) => enderecoDoAcervo({ ...filtros, pagina: numero }, "#obras")}
              rotulo="Páginas do acervo"
              className="pt-14 sm:pt-20"
            />
          </Revelar>
        </>
      ) : (
        <NenhumaObra />
      )}
    </>
  );
}

export function Acervo({ filtros }: AcervoProps) {
  return (
    <TransicaoAcervo>
      <div className="pb-20 sm:pb-28">
        <Container>
          <header className="flex flex-col items-center pt-9 text-center sm:pt-16 lg:pt-[105px]">
            <Revelar efeito="texto">
              <Titulo
                as="h1"
                className="max-w-[762px] text-[clamp(1.75rem,8.6vw,2.25rem)] leading-[0.986] font-medium tracking-[-0.019em] sm:text-[clamp(2.25rem,4.86vw,4.375rem)]"
              >
                Obras do Maranhão para <Enfase>ler</Enfase> e <Enfase>baixar</Enfase>
              </Titulo>
            </Revelar>

            <Revelar efeito="subir" className="relative z-20 mt-5 w-full sm:mt-[41px]">
              <Suspense fallback={<EsqueletoBusca />}>
                <Busca filtros={filtros} />
              </Suspense>
            </Revelar>

            <Revelar
              as="p"
              efeito="subir"
              className="mt-6 max-w-[448px] font-texto text-[15px] leading-[1.35] font-extralight text-[#7d746f] sm:mt-[41px] sm:text-[14.6px] sm:leading-[21px]"
            >
              <Suspense fallback={DESCRICAO_GERAL}>
                <Descricao filtros={filtros} />
              </Suspense>
            </Revelar>

            <Revelar efeito="subir" className="mt-5 w-full sm:mt-[44px]">
              <Suspense fallback={<EsqueletoNumeros />}>
                <Numeros filtros={filtros} />
              </Suspense>
            </Revelar>
          </header>

          <section
            id="obras"
            aria-label="Obras do acervo"
            className="mt-8 scroll-mt-6 sm:mt-14 sm:scroll-mt-10 lg:mt-[64px] lg:scroll-mt-24"
          >
            <ResultadosEmEspera>
              <Suspense fallback={<EsqueletoGrade />}>
                <Resultados filtros={filtros} />
              </Suspense>
            </ResultadosEmEspera>
          </section>
        </Container>
      </div>
    </TransicaoAcervo>
  );
}
