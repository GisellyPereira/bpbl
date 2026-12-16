import Image from "next/image";
import { cn } from "./cn";

type BotaoLimparProps = {
  onLimpar: () => void;
  className?: string;
};

export function BotaoLimpar({ onLimpar, className }: BotaoLimparProps) {
  return (
    <button
      type="button"
      aria-label="Limpar pesquisa"
      onClick={onLimpar}
      className={cn(
        "-mx-1 flex size-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300 hover:bg-areia",
        className,
      )}
    >
      <Image src="/icones/limpar.svg" alt="" width={16} height={16} />
    </button>
  );
}
