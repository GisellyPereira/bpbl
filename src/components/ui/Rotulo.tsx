import type { ElementType, ReactNode } from "react";
import { cn } from "./cn";

const TONS = {
  vinho: "text-vinho",
  cinza: "text-cinza",
  herdar: "",
} as const;

type RotuloProps = {
  children: ReactNode;
  id?: string;
  as?: ElementType;
  tracos?: "nenhum" | "inicio" | "ambos";
  tom?: keyof typeof TONS;
  className?: string;
};

export function Rotulo({ children, id, as: Tag = "p", tracos = "ambos", tom = "vinho", className }: RotuloProps) {
  return (
    <Tag id={id} className={cn("font-texto text-[0.6875rem] uppercase tracking-[0.18em] sm:text-[0.8125rem] sm:tracking-[0.2em] [overflow-wrap:anywhere]", TONS[tom], className)}>
      {tracos !== "nenhum" && <span aria-hidden="true">— </span>}
      {children}
      {tracos === "ambos" && <span aria-hidden="true"> —</span>}
    </Tag>
  );
}
