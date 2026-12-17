import { Suspense } from "react";
import { Revelar } from "@/components/animacao";
import {
  Container,
  NadaEncontrado,
  Paginacao,
  ResultadosEmEspera,
  RolarParaAncora,
  Skeleton,
  TransicaoBusca,
} from "@/components/ui";
import { listarAlbuns, numerosDaGaleria, type FiltrosGaleria } from "@/lib/galeria";
import { BuscaGaleria } from "./BuscaGaleria";
import { CabecalhoGaleria } from "./CabecalhoGaleria";
import { enderecoDaGaleria } from "./endereco";
import { EsqueletoAlbuns, GradeAlbuns } from "./GradeAlbuns";

type GaleriaProps = {
  filtros: Promise<FiltrosGaleria>;
};

const APRESENTACAO = "Saraus, lançamentos, visitas de escolas e os aniversários da casa.";

const plural = (total: number, um: string, varios: string) => `${total.toLocaleString("pt-BR")} ${total === 1 ? um : varios}`;

async function Descricao({ filtros }: GaleriaProps) {
  const { busca } = await filtros;

  if (busca) {
    const { total } = await listarAlbuns({ busca, pagina: 1 });
    if (!total) return <>Nenhum álbum encontrado para “{busca}”.</>;
    return (
      <>
        {plural(total, "álbum encontrado", "álbuns encontrados")} para “{busca}”.
      </>
    );
  }

  const { total, primeiroAno, ultimoAno } = await numerosDaGaleria();
  if (!total) return APRESENTACAO;
  const periodo =
    primeiroAno && ultimoAno && primeiroAno !== ultimoAno
      ? ` entre ${primeiroAno} e ${ultimoAno}`
      : primeiroAno
        ? ` em ${primeiroAno}`
        : "";
  return (
    <>
      {APRESENTACAO} {plural(total, "álbum publicado", "álbuns publicados")}
      {periodo}.
    </>
  );
}

async function Busca({ filtros }: GaleriaProps) {
  const { busca = "" } = await filtros;
  return <BuscaGaleria busca={busca} />;
}

async function Resultados({ filtros: filtrosDaUrl }: GaleriaProps) {
  const filtros = await filtrosDaUrl;
  const { itens, pagina, totalPaginas } = await listarAlbuns(filtros);

  return (
    <>
      <RolarParaAncora key={enderecoDaGaleria(filtros)} />
      {itens.length ? (
        <>
          <GradeAlbuns albuns={itens} />
          <Revelar efeito="subir">
            <Paginacao
              pagina={pagina}
              totalPaginas={totalPaginas}
              href={(numero) => enderecoDaGaleria({ ...filtros, pagina: numero }, "#albuns")}
              rotulo="Páginas da galeria"
              className="pt-14 sm:pt-20"
            />
          </Revelar>
        </>
      ) : filtros.busca ? (
        <NadaEncontrado titulo="Nenhum álbum encontrado">
          Nenhum álbum tem esse nome. Pesquise outro nome para continuar!
        </NadaEncontrado>
      ) : (
        <NadaEncontrado titulo="Álbuns indisponíveis">
          Não foi possível carregar os álbuns agora. Tente de novo em instantes.
        </NadaEncontrado>
      )}
    </>
  );
}

export function Galeria({ filtros }: GaleriaProps) {
  return (
    <TransicaoBusca>
      <div className="pb-20 sm:pb-28">
        <Container>
          <header className="flex flex-col items-center pt-9 text-center sm:pt-16 lg:pt-[90px]">
            <CabecalhoGaleria>
              <Suspense fallback={APRESENTACAO}>
                <Descricao filtros={filtros} />
              </Suspense>
            </CabecalhoGaleria>

            <Revelar efeito="subir" className="relative z-20 mt-6 w-full sm:mt-[37px]">
              <Suspense fallback={<Skeleton className="mx-auto h-[46px] w-full max-w-[780px] rounded-[10px] sm:h-[58px]" />}>
                <Busca filtros={filtros} />
              </Suspense>
            </Revelar>
          </header>

          <section
            id="albuns"
            aria-label="Álbuns da galeria"
            className="mt-10 scroll-mt-6 sm:mt-14 sm:scroll-mt-10 lg:mt-[126px] lg:scroll-mt-24"
          >
            <ResultadosEmEspera>
              <Suspense fallback={<EsqueletoAlbuns />}>
                <Resultados filtros={filtros} />
              </Suspense>
            </ResultadosEmEspera>
          </section>
        </Container>
      </div>
    </TransicaoBusca>
  );
}
