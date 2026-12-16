import type { ReactNode } from "react";
import { Skeleton } from "@/components/ui";
import { buscarCategoria, numerosDaBusca, type FiltrosAcervo } from "@/lib/acervo";

const LIMITE_DO_TERMO = 40;

function Numero({ valor, rotulo }: { valor: string; rotulo: string }) {
  return (
    <div className="flex flex-1 flex-col items-center gap-1 py-3 text-center sm:flex-none sm:flex-row sm:items-baseline sm:gap-2.5 sm:py-0">
      <p className="font-titulo text-[26px] leading-none text-[#2a211c] sm:text-[30px]">{valor}</p>
      <p className="font-titulo text-[15px] leading-tight text-marrom sm:text-[17px]">{rotulo}</p>
    </div>
  );
}

function Numeros({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-stretch justify-center divide-x divide-linha border-y border-linha sm:gap-12 sm:divide-x-0 sm:border-y-0">
      {children}
    </div>
  );
}

const formatar = (numero: number) => numero.toLocaleString("pt-BR");

function termoCurto(termo: string) {
  return termo.length > LIMITE_DO_TERMO ? `${termo.slice(0, LIMITE_DO_TERMO).trimEnd()}…` : termo;
}

export async function NumerosAcervo({ filtros: filtrosDaUrl }: { filtros: Promise<FiltrosAcervo> }) {
  const { busca, categoria: slug } = await filtrosDaUrl;
  const categoria = await buscarCategoria(slug);

  if (busca) {
    const { total } = await numerosDaBusca({ busca, categoria: categoria?.slug });
    if (!total) return null;
    const onde = categoria ? ` em ${categoria.nome}` : "";
    return (
      <Numeros>
        <Numero
          valor={formatar(total)}
          rotulo={`${total === 1 ? "obra encontrada" : "obras encontradas"} para “${termoCurto(busca)}”${onde}`}
        />
      </Numeros>
    );
  }

  if (categoria) {
    const { total, anoMaisAntigo } = await numerosDaBusca({ categoria: categoria.slug });
    if (!total) return null;
    return (
      <Numeros>
        {anoMaisAntigo && <Numero valor={String(anoMaisAntigo)} rotulo="ano da obra mais antiga" />}
        <Numero valor={formatar(total)} rotulo="obras em PDF" />
      </Numeros>
    );
  }

  const { total, anoMaisAntigo } = await numerosDaBusca({});
  if (!total) return null;
  return (
    <Numeros>
      {anoMaisAntigo && <Numero valor={String(anoMaisAntigo)} rotulo="ano da obra mais antiga" />}
      <Numero valor={formatar(total)} rotulo="obras em PDF" />
    </Numeros>
  );
}

export function EsqueletoNumeros() {
  return (
    <div aria-hidden="true" className="flex h-[74px] items-center justify-center gap-12 sm:h-[38px]">
      <Skeleton className="h-7 w-40" />
      <Skeleton className="h-7 w-40 max-sm:hidden" />
    </div>
  );
}
