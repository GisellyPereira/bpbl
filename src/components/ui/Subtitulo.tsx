import type { ComponentPropsWithoutRef } from "react";
import { cn } from "./cn";

const TAMANHOS = {
  padrao: "text-[clamp(0.9375rem,1.35vw,1.1875rem)] leading-[1.55]",
  destaque: "text-[clamp(1rem,1.55vw,1.375rem)] leading-[1.38]",
} as const;

type SubtituloProps = ComponentPropsWithoutRef<"p"> & {
  tamanho?: keyof typeof TAMANHOS;
  tom?: "marrom" | "cinza";
};

export function Subtitulo({ tamanho = "padrao", tom = "marrom", className, ...props }: SubtituloProps) {
  return (
    <p
      className={cn(
        "font-texto",
        TAMANHOS[tamanho],
        tom === "cinza" ? "text-cinza" : "text-marrom",
        className,
      )}
      {...props}
    />
  );
}
