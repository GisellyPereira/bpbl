import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "./cn";

type PaginacaoProps = {
  pagina: number;
  totalPaginas: number;
  rotulo?: string;
  className?: string;
} & ({ href: (pagina: number) => string; aoEscolher?: undefined } | { aoEscolher: (pagina: number) => void; href?: undefined });

type Destino = { href: string } | { onClick: () => void };

type Item = number | "reticencias";

function paginasVisiveis(atual: number, total: number): Item[] {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
  const meio = [atual - 1, atual, atual + 1].filter((p) => p > 1 && p < total);
  const itens: Item[] = [1];
  if (meio[0] > 2) itens.push("reticencias");
  itens.push(...meio);
  if (meio.at(-1)! < total - 1) itens.push("reticencias");
  itens.push(total);
  return itens;
}

const quadrado =
  "flex size-(--lado) items-center justify-center font-titulo text-[0.9375rem] leading-none sm:text-[1.0625rem]";

function LinkPagina({ destino, rotulo, children }: { destino: Destino; rotulo: string; children: ReactNode }) {
  const conteudo = (
    <span className="botao-prisma">
      <span className={cn("botao-face bg-papel text-marrom", quadrado)}>{children}</span>
      <span aria-hidden="true" className={cn("botao-face botao-face--proxima bg-amarelo text-tinta", quadrado)}>
        {children}
      </span>
    </span>
  );
  const classe = "botao inline-flex [--altura:var(--lado)]";

  if ("onClick" in destino) {
    return (
      <button type="button" onClick={destino.onClick} aria-label={rotulo} className={classe}>
        {conteudo}
      </button>
    );
  }
  return (
    <Link href={destino.href} aria-label={rotulo} className={classe}>
      {conteudo}
    </Link>
  );
}

function Seta({ destino, rotulo, children }: { destino?: Destino; rotulo: string; children: ReactNode }) {
  if (!destino) {
    return (
      <span aria-hidden="true" className={cn(quadrado, "text-marrom/30")}>
        {children}
      </span>
    );
  }
  return (
    <LinkPagina destino={destino} rotulo={rotulo}>
      {children}
    </LinkPagina>
  );
}

export function Paginacao({ pagina, totalPaginas, href, aoEscolher, rotulo = "Paginação", className }: PaginacaoProps) {
  if (totalPaginas <= 1) return null;

  const destino = (numero: number): Destino => (aoEscolher ? { onClick: () => aoEscolher(numero) } : { href: href!(numero) });

  return (
    <nav aria-label={rotulo} className={cn("flex justify-center", className)}>
      <ol className="flex items-center gap-1 [--lado:2.25rem] sm:gap-2 sm:[--lado:2.75rem]">
        <li>
          <Seta destino={pagina > 1 ? destino(pagina - 1) : undefined} rotulo="Página anterior">
            ‹
          </Seta>
        </li>

        {paginasVisiveis(pagina, totalPaginas).map((item, i) => {
          if (item === "reticencias") {
            return (
              <li key={`r${i}`} aria-hidden="true" className={cn(quadrado, "text-cinza max-[479px]:hidden")}>
                …
              </li>
            );
          }
          if (item === pagina) {
            return (
              <li key={item} className="flex items-center gap-1.5">
                <span aria-current="page" className={cn(quadrado, "bg-amarelo text-tinta")}>
                  <span className="sr-only">Página </span>
                  {item}
                </span>
                <span className="font-texto text-sm text-cinza min-[480px]:hidden">de {totalPaginas}</span>
              </li>
            );
          }
          return (
            <li key={item} className="max-[479px]:hidden">
              <LinkPagina destino={destino(item)} rotulo={`Página ${item}`}>
                {item}
              </LinkPagina>
            </li>
          );
        })}

        <li>
          <Seta destino={pagina < totalPaginas ? destino(pagina + 1) : undefined} rotulo="Próxima página">
            ›
          </Seta>
        </li>
      </ol>
    </nav>
  );
}
