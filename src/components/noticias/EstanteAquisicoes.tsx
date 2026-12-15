import Link from "next/link";
import type { CSSProperties } from "react";
import { Revelar } from "@/components/animacao";
import { cn, LinkSeta, Rotulo, Subtitulo, Titulo } from "@/components/ui";
import { dataCurta } from "@/lib/noticias/formatar";
import type { Aquisicao } from "@/lib/noticias/tipos";
import "./noticias.css";

const LOMBADAS = [
  { largura: 64, altura: 220, fundo: "bg-amarelo", texto: "text-tinta", mes: 22 },
  { largura: 56, altura: 196, fundo: "bg-vinho", texto: "text-creme", mes: 20 },
  { largura: 60, altura: 184, fundo: "bg-marrom", texto: "text-creme", mes: 20 },
  { largura: 50, altura: 200, fundo: "bg-slot border border-linha", texto: "text-tinta", mes: 20 },
] as const;

function rotulo(aquisicao: Aquisicao) {
  return [
    `Novas aquisições de ${aquisicao.mes}`,
    aquisicao.publicadaEm && `lista publicada em ${dataCurta(aquisicao.publicadaEm)}`,
  ]
    .filter(Boolean)
    .join(", ");
}

function TextoLombada({ aquisicao, tamanhoMes }: { aquisicao: Aquisicao; tamanhoMes: number }) {
  return (
    <>
      <span aria-hidden="true" className="rotate-180 font-texto text-[12em] leading-none whitespace-nowrap [writing-mode:vertical-rl]">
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

export function EstanteAquisicoes({ aquisicoes }: { aquisicoes: Aquisicao[] }) {
  const emPe = aquisicoes.slice(0, LOMBADAS.length);
  const inclinado = aquisicoes[LOMBADAS.length];

  return (
    <section aria-labelledby="titulo-aquisicoes" className="flex flex-col items-center px-4 pt-16 text-center sm:pt-24">
      <Revelar efeito="subir">
        <Rotulo tracos="nenhum" className="text-[12px] tracking-[0.2em] sm:text-sm sm:tracking-[0.2em]">
          Estante do mês
        </Rotulo>
      </Revelar>
      <Revelar efeito="texto" className="mt-2">
        <Titulo id="titulo-aquisicoes" className="text-[clamp(1.75rem,2.78vw,2.5rem)] leading-tight italic">
          Novas aquisições
        </Titulo>
      </Revelar>
      <Revelar efeito="subir" className="mt-2 max-w-[560px]">
        <Subtitulo className="text-[clamp(1rem,1.25vw,1.125rem)]">
          Todo mês, a Biblioteca publica a lista dos livros que entraram no acervo.
        </Subtitulo>
      </Revelar>

      <div className="mt-10 w-full max-w-[370px] [container-type:inline-size]">
        <Revelar
          efeito="livros"
          className="estante-aquisicoes text-[length:min(1px,calc(100cqw/370))]"
        >
          <ul className="flex items-end gap-[6em] px-[24em]">
            {emPe.map((aquisicao, i) => {
              const lombada = LOMBADAS[i % LOMBADAS.length];
              return (
                <li key={aquisicao.slug} data-livro style={{ "--i": i } as CSSProperties}>
                  <Link
                    href={`/noticias/${aquisicao.slug}`}
                    aria-label={rotulo(aquisicao)}
                    className={cn(
                      "relative flex flex-col items-center justify-between py-[13em] pb-[14em]",
                      efeitoLivro,
                      lombada.fundo,
                      lombada.texto,
                    )}
                    style={{ width: `${lombada.largura}em`, height: `${lombada.altura}em` }}
                  >
                    <TextoLombada aquisicao={aquisicao} tamanhoMes={lombada.mes} />
                  </Link>
                </li>
              );
            })}
            {inclinado && (
              <li data-livro style={{ "--i": emPe.length } as CSSProperties} className="relative -ml-[6em] h-[174.5em] w-[68em] shrink-0">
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
              </li>
            )}
          </ul>
          <div aria-hidden="true" className="h-[10em] w-full bg-vinho-escuro" />
        </Revelar>
      </div>

      <Revelar efeito="subir" className="mt-8">
        <LinkSeta href="/acervo" className="text-base sm:text-[17px]">
          Confira as novas aquisições no acervo
        </LinkSeta>
      </Revelar>
    </section>
  );
}
