import Image from "next/image";
import { Revelar } from "@/components/animacao";
import { cn } from "./cn";

export function Selo({ className }: { className?: string }) {
  return (
    <Revelar
      as="span"
      efeito="selo"
      className={cn(
        "absolute top-0 left-1/2 block w-[71px] -translate-x-1/2 -translate-y-1/2 sm:w-[95px]",
        className,
      )}
    >
      <Image src="/ornamentos/selo-bpbl.svg" alt="" width={95} height={122} className="selo-imagem block h-auto w-full" />
      <span aria-hidden="true" className="selo-contraste">
        BP
        <br />
        BL
      </span>
    </Revelar>
  );
}
