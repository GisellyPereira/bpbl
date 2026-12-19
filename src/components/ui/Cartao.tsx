import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "./cn";

type CartaoProps<T extends ElementType> = {
  as?: T;
  tom?: "claro" | "areia";
} & ComponentPropsWithoutRef<T>;

export function Cartao<T extends ElementType = "div">({ as, tom = "claro", className, ...props }: CartaoProps<T>) {
  const Tag = as ?? "div";
  return (
    <Tag
      className={cn(
        "rounded-[12px] border p-6 sm:p-7",
        tom === "claro"
          ? "border-linha/70 bg-papel-claro shadow-[0_18px_24px_-22px_rgb(42_33_28/0.45)]"
          : "border-linha/50 bg-areia",
        className,
      )}
      {...props}
    />
  );
}
