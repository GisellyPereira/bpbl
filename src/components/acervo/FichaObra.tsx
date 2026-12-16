import { Revelar } from "@/components/animacao";
import { dividirPalavras } from "@/components/animacao/dividirPalavras";
import { CORES_LIVRO, type CorLivro } from "@/components/livros";
import { cn, renderizarMarcacao, Skeleton } from "@/components/ui";
import { anoOuSemData, tamanhoArquivo, type Obra } from "@/lib/acervo";
import { enfatizarFinal } from "@/lib/texto";
import { AcoesObra } from "./AcoesObra";
import { corDaObra } from "./cores";
import { LivroDaFicha } from "./LivroDaFicha";

const TITULO_POR_TAMANHO = [
  { ate: 30, classe: "text-[clamp(1.75rem,8.5vw,2.25rem)] leading-[1.05] sm:text-[clamp(2.75rem,4.3vw,3.875rem)] sm:leading-[0.95]" },
  { ate: 60, classe: "text-[clamp(1.5rem,7vw,1.875rem)] leading-[1.08] sm:text-5xl sm:leading-[1]" },
  { ate: 120, classe: "text-[clamp(1.25rem,5.6vw,1.5rem)] leading-[1.15] sm:text-[34px] sm:leading-[1.08]" },
  { ate: Infinity, classe: "text-[clamp(1.125rem,4.8vw,1.25rem)] leading-[1.2] sm:text-[26px] sm:leading-[1.15]" },
];

function tamanhoDoTitulo(titulo: string) {
  return TITULO_POR_TAMANHO.find(({ ate }) => titulo.length <= ate)!.classe;
}

function Dado({ rotulo, valor }: { rotulo: string; valor: string }) {
  return (
    <div className="flex min-w-0 flex-col gap-[3px] sm:gap-2">
      <dt className="font-texto text-[13px] leading-[17px] tracking-[0.077em] text-[#62564e] uppercase sm:text-sm sm:tracking-[0.16em]">
        {rotulo}
      </dt>
      <dd className="font-titulo text-base leading-5 text-tinta sm:text-[15px]">{valor}</dd>
    </div>
  );
}

function corValida(cor: string | undefined): cor is CorLivro {
  return Boolean(cor && cor in CORES_LIVRO);
}

export function FichaObra({ obra, cor }: { obra: Obra; cor?: string }) {
  const arquivo = ["PDF", tamanhoArquivo(obra.tamanhoBytes)].filter(Boolean).join(", ");
  const data = anoOuSemData(obra.ano);
  const categoria = obra.categoria?.nome ?? "Sem categoria";

  return (
    <div className="mx-auto grid max-w-[1040px] items-center gap-16 pt-9 sm:gap-14 sm:pt-16 lg:grid-cols-[354px_minmax(0,496px)] lg:justify-between lg:gap-x-16 lg:pt-[78px]">
      <Revelar efeito="escala" className="relative mx-auto w-full max-w-[354px]">
        <LivroDaFicha cor={corValida(cor) ? cor : corDaObra(obra.id)} />
      </Revelar>

      <div className="flex min-w-0 flex-col">
        <Revelar efeito="texto">
          <h1 className={cn("font-titulo font-medium tracking-[-0.029em] text-pretty text-tinta [overflow-wrap:anywhere]", tamanhoDoTitulo(obra.titulo))}>
            {dividirPalavras(renderizarMarcacao(enfatizarFinal(obra.titulo)))}
          </h1>
        </Revelar>

        <Revelar
          as="p"
          efeito="subir"
          className="mt-2.5 font-texto text-[13px] leading-4 font-extralight tracking-[0.104em] text-[#62564e] uppercase sm:mt-5 sm:tracking-[0.16em]"
        >
          {categoria} · <span className="normal-case">{data}</span>
        </Revelar>

        {obra.descricao && (
          <Revelar
            as="p"
            efeito="subir"
            className="mt-2.5 font-texto text-[17px] leading-[22px] text-[#62564e] [overflow-wrap:anywhere] sm:mt-[30px] sm:text-[15px] sm:leading-[19px] sm:text-marrom"
          >
            {obra.descricao}
          </Revelar>
        )}

        <Revelar efeito="subir" className="mt-[21px] sm:mt-[27px]">
          <AcoesObra titulo={obra.tituloCompleto} detalhes={`Arquivo ${arquivo}`} pdf={obra.pdf} nomeArquivo={obra.nomeArquivo} />
        </Revelar>

        <Revelar efeito="subir" className="mt-[21px] border-t border-linha pt-[21px] sm:mt-[63px] sm:border-0 sm:pt-0">
          <dl className="grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-[minmax(0,272px)_minmax(0,1fr)] sm:gap-x-[61px] sm:gap-y-[33px]">
            <Dado rotulo="Autor" valor={obra.autor ?? "Autor não identificado"} />
            <Dado rotulo="Data" valor={data} />
            <Dado rotulo="Categoria" valor={categoria} />
            <Dado rotulo="Arquivo" valor={arquivo} />
          </dl>
        </Revelar>
      </div>
    </div>
  );
}

export function EsqueletoFicha() {
  return (
    <div className="mx-auto grid max-w-[1040px] items-center gap-8 pt-9 sm:pt-16 lg:pt-[78px] lg:grid-cols-[354px_minmax(0,496px)] lg:justify-between lg:gap-x-16">
      <Skeleton className="mx-auto aspect-square w-[70%] rounded-full sm:w-full" />
      <div className="flex flex-col gap-4">
        <Skeleton className="h-14 w-[85%]" />
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-20 w-full" />
        <div className="flex gap-4">
          <Skeleton className="h-[43px] w-[103px]" />
          <Skeleton className="h-[43px] w-[103px]" />
        </div>
      </div>
    </div>
  );
}
