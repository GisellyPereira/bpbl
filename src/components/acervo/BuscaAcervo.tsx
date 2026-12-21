"use client";

import { useCallback, useOptimistic, useState } from "react";
import { CampoBusca, cn, useTransicaoBusca } from "@/components/ui";
import type { Categoria } from "@/lib/acervo";
import { enderecoDoAcervo } from "./endereco";
import { IconeFechar, IconeFiltros } from "./Icones";
import { PainelCategorias } from "./PainelCategorias";

type BuscaAcervoProps = {
  busca: string;
  categoria?: string;
  categorias: Categoria[];
};

export function BuscaAcervo({ busca, categoria, categorias }: BuscaAcervoProps) {
  const { navegar: navegarNoAcervo } = useTransicaoBusca();
  const [categoriaVisivel, mostrarCategoria] = useOptimistic(categoria);
  const [termo, setTermo] = useState(busca);
  const [filtrosAbertos, setFiltrosAbertos] = useState(false);
  const fecharFiltros = useCallback(() => setFiltrosAbertos(false), []);

  const escolhida = categorias.find((item) => item.slug === categoriaVisivel);

  const navegar = (categoriaEscolhida: string | undefined, termoDaBusca = termo) => {
    setFiltrosAbertos(false);
    navegarNoAcervo(enderecoDoAcervo({ busca: termoDaBusca, categoria: categoriaEscolhida }), () =>
      mostrarCategoria(categoriaEscolhida),
    );
  };

  const escolherCategoria = (categoriaEscolhida: string | undefined) => {
    setTermo("");
    navegar(categoriaEscolhida, "");
  };

  return (
    <CampoBusca
      termo={termo}
      onTermo={setTermo}
      onPesquisar={(termoDaBusca) => navegar(categoriaVisivel, termoDaBusca)}
      onLimpar={() => busca && navegar(categoriaVisivel, "")}
      onFechar={fecharFiltros}
      antesDoCampo={
        escolhida && (
          <button
            type="button"
            onClick={() => navegar(undefined)}
            aria-label={`Remover filtro: ${escolhida.nome}`}
            className="flex min-h-8 max-w-full min-w-0 items-center gap-2 rounded-[4px] bg-papel py-1 pr-2.5 pl-2 font-texto text-[0.8125rem] leading-none font-extralight text-[#7d746f] transition-colors hover:bg-areia hover:text-tinta"
          >
            <IconeFechar className="size-[9px] shrink-0" />
            <span className="min-w-0 truncate" title={escolhida.nome}>
              {escolhida.nome}
            </span>
          </button>
        )
      }
      aoLado={
        <button
          type="button"
          aria-expanded={filtrosAbertos}
          aria-label="Filtrar por categoria"
          onClick={() => setFiltrosAbertos((aberto) => !aberto)}
          className={cn(
            "relative z-50 flex size-[46px] shrink-0 items-center justify-center rounded-md border transition-[color,background-color,border-color,top,left] duration-300 sm:size-[43px] sm:self-center xl:absolute xl:top-[7.5px] xl:left-[calc(100%+8px)]",
            filtrosAbertos && "xl:top-[9px] xl:left-[calc(100%+19px)]",
            filtrosAbertos || escolhida
              ? "border-vinho bg-vinho text-[#fffdf8]"
              : "border-tinta bg-papel text-tinta hover:bg-areia",
          )}
        >
          <IconeFiltros className="h-[13px] w-4" />
        </button>
      }
    >
      {filtrosAbertos && (
        <PainelCategorias categorias={categorias} escolhida={categoriaVisivel} onEscolher={escolherCategoria} />
      )}
    </CampoBusca>
  );
}
