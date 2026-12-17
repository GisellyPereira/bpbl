import { Revelar } from "@/components/animacao";
import { Skeleton } from "@/components/ui";
import type { Album } from "@/lib/galeria";
import { CartaoAlbum } from "./CartaoAlbum";

const COLUNAS = 3;
const ALTA = 386;
const BAIXA = 193;
const LETRAS_POR_LINHA = 28;
const LINHA_DO_TITULO = 27;
const LEGENDA_E_ESPACO = 75;

type Posicao<T> = { item: T; indice: number; alto: boolean; ultimo: boolean };

const altoNoPadrao = (coluna: number, linha: number) => coluna === 2 || (coluna === 0) === (linha % 2 === 0);

const alturaDoTexto = (titulo: string) => Math.ceil(titulo.length / LETRAS_POR_LINHA) * LINHA_DO_TITULO + LEGENDA_E_ESPACO;

function emColunas<T>(itens: T[], titulo: (item: T) => string): Posicao<T>[][] {
  const colunas = Array.from({ length: COLUNAS }, (_, c) =>
    itens.flatMap((item, indice) =>
      indice % COLUNAS === c
        ? [{ item, indice, alto: altoNoPadrao(c, Math.floor(indice / COLUNAS)), ultimo: false }]
        : [],
    ),
  );

  const ocupadas = colunas.filter((coluna) => coluna.length > 0);
  const alturaAntesDoUltimo = ocupadas.map((coluna) =>
    coluna.reduce(
      (soma, posicao, i) =>
        i === coluna.length - 1 ? soma + alturaDoTexto(titulo(posicao.item)) : soma + (posicao.alto ? ALTA : BAIXA) + alturaDoTexto(titulo(posicao.item)),
      0,
    ),
  );

  let melhor = { diferenca: Infinity, escolha: 0 };
  for (let escolha = 0; escolha < 1 << ocupadas.length; escolha++) {
    const totais = alturaAntesDoUltimo.map((altura, c) => altura + (escolha & (1 << c) ? ALTA : BAIXA));
    const diferenca = Math.max(...totais) - Math.min(...totais);
    if (diferenca < melhor.diferenca) melhor = { diferenca, escolha };
  }

  ocupadas.forEach((coluna, c) => {
    const ultima = coluna[coluna.length - 1];
    ultima.alto = Boolean(melhor.escolha & (1 << c));
    ultima.ultimo = true;
  });

  return colunas;
}

const grade =
  "mx-auto grid max-w-[1040px] grid-cols-1 gap-x-4 gap-y-9 min-[480px]:grid-cols-2 sm:gap-x-6 sm:gap-y-12 md:flex md:gap-[33px]";
const coluna = "contents md:flex md:min-w-0 md:flex-1 md:flex-col md:gap-8";

export function GradeAlbuns({ albuns }: { albuns: Album[] }) {
  return (
    <div className={grade}>
      {emColunas(albuns, (album) => album.titulo).map((posicoes, c) => (
        <ul key={c} className={coluna}>
          {posicoes.map(({ item: album, indice, alto, ultimo }) => (
            <Revelar
              as="li"
              efeito="subir"
              imediato
              key={album.id}
              style={{ order: indice }}
              className={ultimo ? "md:flex md:flex-1 md:flex-col" : undefined}
            >
              <CartaoAlbum album={album} alto={alto} esticar={ultimo} />
            </Revelar>
          ))}
        </ul>
      ))}
    </div>
  );
}

export function EsqueletoAlbuns({ quantidade = 12 }: { quantidade?: number }) {
  const vazios = Array.from({ length: quantidade }, (_, indice) => indice);
  return (
    <div aria-hidden="true" className={grade}>
      {emColunas(vazios, () => "").map((posicoes, c) => (
        <div key={c} className={coluna}>
          {posicoes.map(({ indice, alto }) => (
            <div key={indice} className="flex flex-col" style={{ order: indice }}>
              <Skeleton
                className={
                  alto
                    ? "aspect-[4/3] rounded-[15px] md:aspect-[325/386]"
                    : "aspect-[4/3] rounded-[15px] md:aspect-[325/193]"
                }
              />
              <Skeleton className="mt-3 h-3 w-28" />
              <Skeleton className="mt-3 h-6 w-[85%]" />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
