import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "./cn";

type LinkSetaProps = ComponentPropsWithoutRef<typeof Link>;

export function LinkSeta({ className, children, ...props }: LinkSetaProps) {
  return (
    <Link
      className={cn(
        "group inline-flex items-baseline gap-1.5 font-texto text-base text-vinho sm:text-lg underline decoration-transparent underline-offset-4 transition-[text-decoration-color] duration-300 hover:decoration-current",
        className,
      )}
      {...props}
    >
      {children}
      <span aria-hidden="true" className="transition-transform duration-300 ease-out group-hover:translate-x-1">
        →
      </span>
    </Link>
  );
}
