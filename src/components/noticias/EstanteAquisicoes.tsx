import Link from "next/link";
import { Revelar } from "@/components/animacao";
import { Estante, LivroDaEstante } from "@/components/livros";
import { AvisoSemDados, CabecalhoSecao, cn, LinkSeta, Skeleton } from "@/components/ui";
import { dataCurta } from "@/lib/noticias/formatar";
import type { Aquisicao } from "@/lib/noticias/tipos";

const LOMBADAS = [
  {
    largura: 64,
    altura: 220,
    fundo: "bg-amarelo",
    texto: "text-tinta",
    mes: 22,
  },
  { largura: 56, altura: 196, fundo: "bg-vinho", texto: "text-creme", mes: 20 },
  {
    largura: 60,
    altura: 184,
    fundo: "bg-marrom",
    texto: "text-creme",
    mes: 20,
  },
  {
    largura: 50,
    altura: 200,
    fundo: "bg-slot border border-linha",
    texto: "text-tinta",
    mes: 20,
  },
] as const;

function rotulo(aquisicao: Aquisicao) {
  return [
    `Novas aquisições de ${aquisicao.mes}`,
    aquisicao.publicadaEm &&
      `lista publicada em ${dataCurta(aquisicao.publicadaEm)}`,
  ]
    .filter(Boolean)
    .join(", ");
}

function TextoLombada({
  aquisicao,
  tamanhoMes,
}: {
  aquisicao: Aquisicao;
  tamanhoMes: number;
}) {
  return (
    <>
      <span
        aria-hidden="true"
        className="rotate-180 font-texto text-[12em] leading-none whitespace-nowrap [writing-mode:vertical-rl]"
      >
        {dataCurta(aquisicao.publicadaEm).replace(/ \d{4}$/, "")}
      </span>
      <span
        aria-hidden="true"
        className="rotate-180 font-titulo leading-none whitespace-nowrap [writing-mode:vertical-rl]"
        style={{ fontSize: `${tamanhoMes}em` }}
      >
        {aquisicao.mes}
      </span>
    </>
  );
}

const efeitoLivro =
  "transition-[translate,box-shadow] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:-translate-y-[12em] hover:shadow-[0_10px_14px_-10px_rgb(42_33_28/0.45)] focus-visible:-translate-y-[12em]";

export function EstanteAquisicoes({ aquisicoes }: { aquisicoes?: Aquisicao[] }) {
  const emPe = aquisicoes?.slice(0, LOMBADAS.length) ?? [];
  const inclinado = aquisicoes?.[LOMBADAS.length];

  return (
    <section
      aria-labelledby="titulo-aquisicoes"
      className="flex flex-col items-center px-4 pt-16 text-center sm:pt-24"
    >
      <CabecalhoSecao
        id="titulo-aquisicoes"
        rotulo="Estante do mês"
        tracos="nenhum"
        classeTitulo="italic"
        subtitulo="Todo mês, a Biblioteca publica a lista dos livros que entraram no acervo."
      >
        Novas aquisições
      </CabecalhoSecao>

      {!aquisicoes ? (
        <Skeleton aria-hidden="true" className="mt-10 aspect-[370/300] w-full max-w-[370px] rounded-[4px]" />
      ) : aquisicoes.length ? (
        <>
          <div className="mt-10 w-full max-w-[370px] [container-type:inline-size]">
            <Estante
              className="text-[length:min(1px,calc(100cqw/370))]"
              classeLista="gap-[6em] px-[24em]"
              prateleira={
                <div
                  aria-hidden="true"
                  className="h-[10em] w-full bg-vinho-escuro"
                />
              }
            >
              {emPe.map((aquisicao, i) => {
                const lombada = LOMBADAS[i % LOMBADAS.length];
                return (
                  <LivroDaEstante key={aquisicao.slug} indice={i}>
                    <Link
                      href={`/noticias/${aquisicao.slug}`}
                      aria-label={rotulo(aquisicao)}
                      className={cn(
                        "relative flex flex-col items-center justify-between py-[13em] pb-[14em]",
                        efeitoLivro,
                        lombada.fundo,
                        lombada.texto,
                      )}
                      style={{
                        width: `${lombada.largura}em`,
                        height: `${lombada.altura}em`,
                      }}
                    >
                      <TextoLombada
                        aquisicao={aquisicao}
                        tamanhoMes={lombada.mes}
                      />
                    </Link>
                  </LivroDaEstante>
                );
              })}
              {inclinado && (
                <LivroDaEstante
                  indice={emPe.length}
                  className="relative -ml-[6em] h-[174.5em] w-[68em] shrink-0"
                >
                  <Link
                    href={`/noticias/${inclinado.slug}`}
                    aria-label={rotulo(inclinado)}
                    className={cn(
                      "absolute bottom-0 left-[24em] flex h-[170em] w-[44em] origin-bottom-left -rotate-8 flex-col items-center justify-between bg-[#006168] py-[13em] pb-[14em] text-creme",
                      efeitoLivro,
                    )}
                  >
                    <TextoLombada aquisicao={inclinado} tamanhoMes={20} />
                  </Link>
                </LivroDaEstante>
              )}
            </Estante>
          </div>

          <Revelar efeito="subir" className="mt-8">
            <LinkSeta href="/acervo" className="text-base sm:text-[1.0625rem]">
              Confira as novas aquisições no acervo
            </LinkSeta>
          </Revelar>
        </>
      ) : (
        <AvisoSemDados titulo="Lista indisponível" className="mt-10">
          Não foi possível carregar as novas aquisições agora. Tente de novo em
          instantes.
        </AvisoSemDados>
      )}
    </section>
  );
}
