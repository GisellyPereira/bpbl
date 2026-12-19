import { Suspense, type ReactNode } from "react";
import { Skeleton } from "@/components/ui";
import { anoMaisAntigo, buscarCategoria, obrasDoAcervo, totalDeObras, type FiltrosAcervo } from "@/lib/acervo";

const LIMITE_DO_TERMO = 40;

function Numero({ valor, rotulo, oculto }: { valor: string; rotulo: string; oculto?: boolean }) {
  return (
    <div
      aria-hidden={oculto || undefined}
      data-oculto={oculto || undefined}
      className="flex flex-1 flex-col items-center gap-1 py-3 text-center data-oculto:invisible sm:flex-none sm:flex-row sm:items-baseline sm:gap-2.5 sm:py-0"
    >
      <p className="font-titulo text-[1.625rem] leading-none text-[#2a211c] sm:text-[1.875rem]">{valor}</p>
      <p className="font-titulo text-[0.9375rem] leading-tight text-marrom sm:text-[1.0625rem]">{rotulo}</p>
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

async function AnoMaisAntigo({ categoria, pagina }: { categoria?: string; pagina?: number }) {
  await obrasDoAcervo({ categoria, pagina });
  const ano = await anoMaisAntigo(categoria);
  return ano ? <Numero valor={String(ano)} rotulo="ano da obra mais antiga" /> : null;
}

export async function NumerosAcervo({ filtros: filtrosDaUrl }: { filtros: Promise<FiltrosAcervo> }) {
  const { busca, categoria: slug, pagina } = await filtrosDaUrl;
  const categoria = await buscarCategoria(slug);
  const total = await totalDeObras({ busca, categoria: categoria?.slug });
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
      <Suspense fallback={<Numero valor="0000" rotulo="ano da obra mais antiga" oculto />}>
        <AnoMaisAntigo categoria={categoria?.slug} pagina={pagina} />
      </Suspense>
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
