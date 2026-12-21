import { cn } from "@/components/ui";
import type { Categoria } from "@/lib/acervo";

type PainelCategoriasProps = {
  categorias: Pick<Categoria, "slug" | "nome">[];
  todas?: string;
  escolhida?: string;
  onEscolher: (categoria: string | undefined) => void;
};

function Radio({ marcado }: { marcado: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-[14px] shrink-0 items-center justify-center rounded-full transition-colors duration-300 sm:size-[13px]",
        marcado ? "bg-vinho" : "border border-borda bg-papel sm:border-[0.5px]",
      )}
    >
      {marcado && <span className="size-[5px] rounded-full bg-[#fffdf8]" />}
    </span>
  );
}

export function PainelCategorias({ categorias, todas, escolhida, onEscolher }: PainelCategoriasProps) {
  const opcoes = todas ? [{ slug: undefined, nome: todas }, ...categorias] : categorias;
  return (
    <div className="mt-2 rounded-md border border-pauta bg-[#fffdf8] px-3 pt-3 pb-1 xl:absolute xl:top-0 xl:left-[calc(100%+10px)] xl:z-40 xl:mt-0 xl:w-[242px] xl:rounded-[10px] xl:border-0 xl:px-[9px] xl:pt-[58px] xl:pb-3 xl:shadow-[0_24px_30px_-28px_#2a201bcc]">
      <p id="titulo-filtros" className="font-texto text-[1.0625rem] leading-none text-vinho xl:sr-only">
        Filtros
      </p>
      <div
        role="radiogroup"
        aria-labelledby="titulo-filtros"
        data-lenis-prevent
        className="mt-1 xl:mt-0 xl:max-h-[172px] xl:overflow-y-auto xl:overscroll-contain xl:pr-3 xl:[scrollbar-color:#ebe7e0_transparent] xl:[scrollbar-width:thin]"
      >
        {opcoes.map((categoria) => {
          const marcada = categoria.slug === escolhida;
          return (
            <button
              key={categoria.slug ?? "todas"}
              type="button"
              role="radio"
              aria-checked={marcada}
              onClick={() => onEscolher(categoria.slug)}
              className={cn(
                "flex w-full items-center justify-between gap-4 py-2.5 text-left font-texto text-[0.875rem] leading-[1.15] font-extralight transition-colors duration-300 hover:text-tinta xl:px-1.5 xl:py-[9px] xl:text-base xl:leading-[1.1]",
                marcada ? "text-tinta" : "text-[#7d746f]",
              )}
            >
              {categoria.nome}
              <Radio marcado={marcada} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
