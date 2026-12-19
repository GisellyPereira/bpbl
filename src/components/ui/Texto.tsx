import type { ComponentPropsWithoutRef } from "react";
import { cn } from "./cn";

const TAMANHOS = {
  padrao: "text-[0.9375rem] sm:text-base",
  medio: "text-base sm:text-lg",
  leitura: "text-[clamp(1.0625rem,0.5vw_+_0.8rem,1.25rem)] font-light leading-[1.6]",
} as const;

type TextoProps = ComponentPropsWithoutRef<"p"> & {
  tamanho?: keyof typeof TAMANHOS;
  tom?: "marrom" | "tinta" | "cinza";
};

const TONS = {
  marrom: "text-marrom",
  tinta: "text-tinta",
  cinza: "text-cinza",
} as const;

export function Texto({ tamanho = "padrao", tom = "marrom", className, ...props }: TextoProps) {
  return <p className={cn("font-texto leading-[1.55]", TAMANHOS[tamanho], TONS[tom], className)} {...props} />;
}
