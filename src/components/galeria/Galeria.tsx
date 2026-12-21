import { Suspense } from "react";
import { Revelar } from "@/components/animacao";
import {
  Container,
  NadaEncontrado,
  Paginacao,
  ResultadosEmEspera,
  RolarParaAncora,
  TransicaoBusca,
} from "@/components/ui";
import { anosDaGaleria, listarAlbuns, numerosDaGaleria, type FiltrosGaleria } from "@/lib/galeria";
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
  const { busca, ano } = await filtros;

  if (busca) {
    const { total } = await listarAlbuns({ busca, ano, pagina: 1 });
    const emAno = ano ? ` em ${ano}` : "";
    if (!total) return <>Nenhum álbum encontrado para “{busca}”{emAno}.</>;
    return (
      <>
        {plural(total, "álbum encontrado", "álbuns encontrados")} para “{busca}”{emAno}.
      </>
    );
  }

  if (ano) {
    const { total } = await listarAlbuns({ ano, pagina: 1 });
    if (!total) return <>Nenhum álbum publicado em {ano}.</>;
    return (
      <>
        {plural(total, "álbum publicado", "álbuns publicados")} em {ano}.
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
  const [{ busca = "", ano }, anos] = await Promise.all([filtros, anosDaGaleria()]);
  return <BuscaGaleria busca={busca} ano={ano} anos={anos} />;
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
      ) : filtros.ano && !filtros.busca ? (
        <NadaEncontrado titulo="Nenhum álbum nesse ano">
          Não há álbuns publicados em {filtros.ano}. Escolha outro ano no filtro.
        </NadaEncontrado>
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
              <Suspense fallback={<BuscaGaleria busca="" anos={[]} />}>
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
