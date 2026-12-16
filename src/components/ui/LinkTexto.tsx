import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "./cn";

const SUBLINHADOS = {
  "ao-passar":
    "underline decoration-transparent decoration-1 underline-offset-4 transition-[color,text-decoration-color] duration-300 hover:decoration-current",
  sempre:
    "text-vinho underline decoration-1 underline-offset-[3px] transition-[text-decoration-color] duration-300 hover:decoration-transparent",
} as const;

export type Sublinhado = keyof typeof SUBLINHADOS;

export function classeLinkTexto(
  sublinhado: Sublinhado = "ao-passar",
  className?: string,
) {
  return cn(SUBLINHADOS[sublinhado], className);
}

type LinkTextoProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & {
  href: string;
  sublinhado?: Sublinhado;
};

export function LinkTexto({
  href,
  sublinhado,
  className,
  ...props
}: LinkTextoProps) {
  const classe = classeLinkTexto(sublinhado, className);
  if (href.startsWith("/") && !props.target)
    return <Link href={href} className={classe} {...props} />;
  return <a href={href} className={classe} {...props} />;
}
