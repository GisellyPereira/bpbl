"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { cn } from "./cn";
import { temPaginaAnterior } from "./historico";
import { SetaVoltar } from "./SetaVoltar";

type LinkVoltarProps = {
  href: string;
  className?: string;
};

export function LinkVoltar({ href, className }: LinkVoltarProps) {
  const router = useRouter();

  return (
    <Link
      href={href}
      onClick={(evento) => {
        if (!temPaginaAnterior()) return;
        evento.preventDefault();
        router.back();
      }}
      className={cn(
        "group inline-flex items-center gap-[0.45em] py-1.5 font-texto text-base font-light text-vinho sm:text-[1.0625rem]",
        className,
      )}
    >
      <SetaVoltar className="transition-transform duration-300 ease-out group-hover:-translate-x-1" />
      <span className="underline decoration-transparent underline-offset-4 transition-[text-decoration-color] duration-300 group-hover:decoration-current">
        Voltar
      </span>
    </Link>
  );
}
