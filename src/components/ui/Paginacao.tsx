import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "./cn";

type PaginacaoProps = {
  pagina: number;
  totalPaginas: number;
  href: (pagina: number) => string;
  rotulo?: string;
  className?: string;
};

type Item = number | "reticencias";

function paginasVisiveis(atual: number, total: number): Item[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const meio = [atual - 1, atual, atual + 1].filter((p) => p > 1 && p < total);
  const itens: Item[] = [1];
  if (meio[0] > 2) itens.push("reticencias");
  itens.push(...meio);
  if (meio.at(-1)! < total - 1) itens.push("reticencias");
  itens.push(total);
  return itens;
}

const quadrado =
  "flex size-(--lado) items-center justify-center font-titulo text-[15px] leading-none sm:text-[17px]";

function LinkPagina({ href, rotulo, children }: { href: string; rotulo: string; children: ReactNode }) {
  return (
    <Link href={href} aria-label={rotulo} className="botao inline-flex [--altura:var(--lado)]">
      <span className="botao-prisma">
        <span className={cn("botao-face bg-papel text-marrom", quadrado)}>{children}</span>
        <span aria-hidden="true" className={cn("botao-face botao-face--proxima bg-amarelo text-tinta", quadrado)}>
          {children}
        </span>
      </span>
    </Link>
  );
}

function Seta({ href, rotulo, children }: { href?: string; rotulo: string; children: ReactNode }) {
  if (!href) {
    return (
      <span aria-hidden="true" className={cn(quadrado, "text-marrom/30")}>
        {children}
      </span>
    );
  }
  return (
    <LinkPagina href={href} rotulo={rotulo}>
      {children}
    </LinkPagina>
  );
}

export function Paginacao({ pagina, totalPaginas, href, rotulo = "Paginação", className }: PaginacaoProps) {
  if (totalPaginas <= 1) return null;

  return (
    <nav aria-label={rotulo} className={cn("flex justify-center", className)}>
      <ol className="flex items-center gap-1 [--lado:2.25rem] sm:gap-2 sm:[--lado:2.75rem]">
        <li>
          <Seta href={pagina > 1 ? href(pagina - 1) : undefined} rotulo="Página anterior">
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
              <LinkPagina href={href(item)} rotulo={`Página ${item}`}>
                {item}
              </LinkPagina>
            </li>
          );
        })}

        <li>
          <Seta href={pagina < totalPaginas ? href(pagina + 1) : undefined} rotulo="Próxima página">
            ›
          </Seta>
        </li>
      </ol>
    </nav>
  );
}
