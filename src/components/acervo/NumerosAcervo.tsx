import type { ReactNode } from "react";
import { Skeleton } from "@/components/ui";
import { anoMaisAntigo, buscarCategoria, totalDeObras, type FiltrosAcervo } from "@/lib/acervo";

const LIMITE_DO_TERMO = 40;

function Numero({ valor, rotulo }: { valor: string; rotulo: string }) {
  return (
    <div className="flex flex-1 flex-col items-center gap-1 py-1 text-center sm:flex-none sm:flex-row sm:items-baseline sm:gap-2.5 sm:py-0">
      <p className="font-titulo text-[1.375rem] leading-none text-[#2a211c] sm:text-[1.875rem]">{valor}</p>
      <p className="font-titulo text-[0.875rem] leading-tight text-marrom sm:text-[1.0625rem]">{rotulo}</p>
    </div>
  );
}

function Numeros({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-stretch justify-center sm:gap-12">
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
  const [total, ano] = await Promise.all([
    totalDeObras({ busca, categoria: categoria?.slug }),
    busca ? undefined : anoMaisAntigo(categoria?.slug),
  ]);
  if (!total) return null;

  if (busca) {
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

  return (
    <Numeros>
      {ano && <Numero valor={String(ano)} rotulo="ano da obra mais antiga" />}
      <Numero valor={formatar(total)} rotulo="obras em PDF" />
    </Numeros>
  );
}

export function EsqueletoNumeros() {
  return (
    <div aria-hidden="true" className="flex h-[52px] items-center justify-center gap-12 sm:h-[38px]">
      <Skeleton className="h-7 w-40" />
      <Skeleton className="h-7 w-40 max-sm:hidden" />
    </div>
  );
}
