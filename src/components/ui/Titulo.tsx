import type { ElementType, ReactNode } from "react";
import { dividirPalavras } from "@/components/animacao/dividirPalavras";
import { cn } from "./cn";

const TAMANHOS = {
  vitrine: "text-[clamp(2.125rem,6.7vw,6rem)] leading-[0.84] tracking-[-0.04em]",
  grande: "text-[clamp(1.875rem,6.6vw,4.5rem)] font-medium leading-[1.02]",
  destaque: "text-[clamp(1.75rem,6vw-1.0625rem,4.3125rem)] font-medium leading-[1.06]",
  secao: "text-[clamp(1.625rem,4.6vw,3.5rem)] leading-[1.15]",
  manifesto: "text-[clamp(1.625rem,3vw,2.6875rem)] leading-[1.14] tracking-[-0.013em]",
  bloco: "text-[clamp(1.625rem,2.8vw,2.52rem)] leading-[1.1] tracking-[-0.015em]",
  chamada: "text-[clamp(1.25rem,2.22vw,2rem)] font-medium leading-[1.31]",
  subsecao: "text-[clamp(1.375rem,3vw,2.125rem)] leading-[1.2]",
  card: "text-[clamp(1rem,2.4vw,1.6875rem)] leading-[1.22]",
} as const;

type TituloProps = {
  as?: ElementType;
  tamanho?: keyof typeof TAMANHOS;
  children: ReactNode;
  className?: string;
  id?: string;
  animarPalavras?: boolean;
};

export function Titulo({
  as: Tag = "h2",
  tamanho = "secao",
  children,
  className,
  id,
  animarPalavras = true,
}: TituloProps) {
  return (
    <Tag id={id} className={cn("font-titulo text-tinta text-balance hyphens-auto [overflow-wrap:break-word]", TAMANHOS[tamanho], className)}>
      {animarPalavras ? dividirPalavras(children) : children}
    </Tag>
  );
}

type EnfaseProps = {
  children: ReactNode;
  vinho?: boolean;
};

export function Enfase({ children, vinho = false }: EnfaseProps) {
  return <em className={cn("font-normal italic", vinho && "text-vinho")}>{children}</em>;
}
