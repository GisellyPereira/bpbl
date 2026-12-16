import type { ReactNode } from "react";
import { cn } from "@/components/ui";
import { CapaLivro, type CorLivro } from "./CapaLivro";

type CapaFlutuanteProps = {
  cor: CorLivro;
  tamanhoSigla?: string;
  className?: string;
  children?: ReactNode;
};

export function CapaFlutuante({ cor, tamanhoSigla, className, children }: CapaFlutuanteProps) {
  return (
    <span
      className={cn(
        "block [container-type:inline-size] transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:-translate-y-2 group-focus-visible:-translate-y-2",
        className,
      )}
    >
      <CapaLivro
        cor={cor}
        tamanhoSigla={tamanhoSigla}
        className="shadow-[-5cqw_6cqw_12.5cqw_0_rgb(108_96_76/0.8)] transition-shadow duration-500 group-hover:shadow-[-6.5cqw_9cqw_16cqw_0_rgb(108_96_76/0.75)]"
      >
        {children}
      </CapaLivro>
    </span>
  );
}
