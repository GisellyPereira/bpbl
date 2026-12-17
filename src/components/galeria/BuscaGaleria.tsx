"use client";

import { useState } from "react";
import { CampoBusca, useTransicaoBusca } from "@/components/ui";
import { enderecoDaGaleria } from "./endereco";

export function BuscaGaleria({ busca }: { busca: string }) {
  const { navegar } = useTransicaoBusca();
  const [termo, setTermo] = useState(busca);

  return (
    <CampoBusca
      action="/galeria"
      rotulo="Pesquisar na galeria"
      placeholder="Pesquise pelo nome do álbum"
      placeholderCurto="Nome do álbum"
      sugestoes="/galeria/sugestoes"
      termo={termo}
      onTermo={setTermo}
      onPesquisar={(termoDaBusca) => navegar(enderecoDaGaleria({ busca: termoDaBusca }))}
      onLimpar={() => busca && navegar(enderecoDaGaleria({}))}
    />
  );
}
