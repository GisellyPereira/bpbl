import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "./cn";

const VARIANTES = {
  escuro: { face: "bg-tinta text-creme", proxima: "bg-vinho text-creme" },
  vinho: { face: "bg-vinho text-creme", proxima: "bg-tinta text-creme" },
  amarelo: { face: "border-[0.5px] border-tinta bg-amarelo text-tinta", proxima: "border-[0.5px] border-tinta bg-tinta text-amarelo" },
  contorno: { face: "border border-tinta bg-papel text-tinta", proxima: "border border-tinta bg-tinta text-creme" },
  vazado: { face: "border border-tinta bg-transparent text-tinta", proxima: "border border-tinta bg-tinta text-creme" },
  contornoVinho: { face: "border border-vinho bg-papel text-vinho", proxima: "border border-vinho bg-vinho text-creme" },
} as const;

type Variante = keyof typeof VARIANTES;

type BotaoBase = {
  variante?: Variante;
  versalete?: boolean;
  className?: string;
  children: ReactNode;
};

type BotaoComoLink = BotaoBase & { href: string } & Omit<ComponentPropsWithoutRef<typeof Link>, "href" | "className" | "children">;
type BotaoComoBotao = BotaoBase & { href?: undefined } & Omit<ComponentPropsWithoutRef<"button">, "className" | "children">;

export type BotaoProps = BotaoComoLink | BotaoComoBotao;

export function Botao(props: BotaoProps) {
  const { variante = "escuro", versalete = false, className, children, ...resto } = props;
  const cores = VARIANTES[variante];
  const face = cn(
    "flex min-h-(--altura) w-full items-center justify-center gap-2 rounded px-(--recuo) py-1.5 text-center font-texto leading-tight text-balance",
    versalete ? "text-[0.6875rem] uppercase tracking-[0.12em] sm:text-xs" : "text-sm sm:text-base",
  );

  const conteudo = (
    <span className="botao-prisma w-full">
      <span className={cn("botao-face", face, cores.face)}>{children}</span>
      <span aria-hidden="true" className={cn("botao-face botao-face--proxima", face, cores.proxima)}>
        {children}
      </span>
    </span>
  );

  const classes = cn(
    "botao inline-flex max-w-full rounded [--altura:2.375rem] [--recuo:14px] sm:[--altura:2.75rem] sm:[--recuo:22px]",
    versalete && "[--altura:2.25rem] [--recuo:12px] sm:[--altura:2.625rem] sm:[--recuo:20px]",
    className,
  );

  if (resto.href !== undefined && "download" in resto) {
    const { href, ...link } = resto as Omit<BotaoComoLink, keyof BotaoBase>;
    return (
      <a href={String(href)} className={classes} {...(link as ComponentPropsWithoutRef<"a">)}>
        {conteudo}
      </a>
    );
  }

  if (resto.href !== undefined) {
    return (
      <Link className={classes} {...(resto as Omit<BotaoComoLink, keyof BotaoBase>)}>
        {conteudo}
      </Link>
    );
  }

  const { type = "button", ...botao } = resto as Omit<BotaoComoBotao, keyof BotaoBase>;
  return (
    <button type={type} className={classes} {...botao}>
      {conteudo}
    </button>
  );
}
