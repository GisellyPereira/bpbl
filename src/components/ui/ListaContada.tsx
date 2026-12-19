import { cn } from "./cn";

type ItemContado = { quantidade: number; nome: string };

export function ListaContada({ itens, className }: { itens: readonly ItemContado[]; className?: string }) {
  return (
    <ul className={cn("border-b border-linha/70", className)}>
      {itens.map((item) => (
        <li
          key={item.nome}
          className="flex items-baseline gap-4 border-t border-linha/70 py-2 font-texto text-[0.9375rem] leading-[1.45] text-tinta sm:gap-5 sm:text-base"
        >
          <span className="w-6 shrink-0 text-sm text-vinho tabular-nums">
            <span className="sr-only">Quantidade: </span>
            {String(item.quantidade).padStart(2, "0")}
          </span>
          <span className="min-w-0">{item.nome}</span>
        </li>
      ))}
    </ul>
  );
}
