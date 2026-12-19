import { cn } from "./cn";

export function ListaMarcada({ itens, className }: { itens: readonly string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-col gap-2.5", className)}>
      {itens.map((item) => (
        <li
          key={item}
          className="relative pl-5 font-texto text-[0.9375rem] leading-[1.6] text-marrom before:absolute before:top-[0.68em] before:left-0.5 before:size-[5px] before:rounded-full before:bg-vinho sm:text-base"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
