"use client";

import { useCallback, useOptimistic, useState } from "react";
import { IconeFechar, IconeFiltros } from "@/components/acervo/Icones";
import { PainelCategorias } from "@/components/acervo/PainelCategorias";
import { CampoBusca, cn, useTransicaoBusca } from "@/components/ui";
import { enderecoDaGaleria } from "./endereco";

type BuscaGaleriaProps = {
  busca: string;
  ano?: number;
  anos: number[];
};

export function BuscaGaleria({ busca, ano, anos }: BuscaGaleriaProps) {
  const { navegar: navegarNaGaleria } = useTransicaoBusca();
  const [anoVisivel, mostrarAno] = useOptimistic(ano);
  const [termo, setTermo] = useState(busca);
  const [filtrosAbertos, setFiltrosAbertos] = useState(false);
  const fecharFiltros = useCallback(() => setFiltrosAbertos(false), []);

  const navegar = (anoEscolhido: number | undefined, termoDaBusca = termo) => {
    setFiltrosAbertos(false);
    navegarNaGaleria(
      enderecoDaGaleria({ busca: termoDaBusca, ano: anoEscolhido }),
      () => mostrarAno(anoEscolhido),
    );
  };

  return (
    <CampoBusca
      action="/galeria"
      rotulo="Pesquisar na galeria"
      placeholder="Pesquise pelo nome do álbum"
      placeholderCurto="Nome do álbum"
      sugestoes="/galeria/sugestoes"
      termo={termo}
      onTermo={setTermo}
      onPesquisar={(termoDaBusca) => navegar(anoVisivel, termoDaBusca)}
      onLimpar={() => busca && navegar(anoVisivel, "")}
      onFechar={fecharFiltros}
      antesDoCampo={
        anoVisivel && (
          <button
            type="button"
            onClick={() => navegar(undefined)}
            aria-label={`Remover filtro: ${anoVisivel}`}
            className="flex min-h-8 max-w-full min-w-0 items-center gap-2 rounded-[4px] bg-papel py-1 pr-2.5 pl-2 font-texto text-[0.8125rem] leading-none font-extralight text-[#7d746f] transition-colors hover:bg-areia hover:text-tinta"
          >
            <IconeFechar className="size-[9px] shrink-0" />
            <span>{anoVisivel}</span>
          </button>
        )
      }
      aoLado={
        <button
          type="button"
          aria-expanded={filtrosAbertos}
          aria-label="Filtrar por ano"
          onClick={() => setFiltrosAbertos((aberto) => !aberto)}
          className={cn(
            "relative z-50 flex size-[46px] shrink-0 items-center justify-center rounded-md border transition-colors duration-300 sm:size-[43px] sm:self-center xl:absolute xl:top-[9px] xl:left-[calc(100%+19px)]",
            filtrosAbertos || anoVisivel
              ? "border-vinho bg-vinho text-[#fffdf8]"
              : "border-tinta bg-papel text-tinta hover:bg-areia",
          )}
        >
          <IconeFiltros className="h-[13px] w-4" />
        </button>
      }
    >
      {filtrosAbertos && (
        <PainelCategorias
          todas="Todos"
          categorias={anos.map((item) => ({
            slug: String(item),
            nome: String(item),
          }))}
          escolhida={anoVisivel ? String(anoVisivel) : undefined}
          onEscolher={(escolhido) =>
            navegar(escolhido ? Number(escolhido) : undefined)
          }
        />
      )}
    </CampoBusca>
  );
}
