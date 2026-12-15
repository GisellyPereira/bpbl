import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "./cn";

type ContainerProps<T extends ElementType> = {
  as?: T;
} & ComponentPropsWithoutRef<T>;

export function Container<T extends ElementType = "div">({ as, className, ...props }: ContainerProps<T>) {
  const Tag = as ?? "div";
  return <Tag className={cn("mx-auto w-full max-w-[1248px] px-4 min-[360px]:px-6", className)} {...props} />;
}
