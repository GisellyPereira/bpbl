import { cn } from "@/components/ui";
import { dataCurta } from "@/lib/noticias/formatar";

export function CarimboData({ data, className }: { data: string; className?: string }) {
  if (!data) return null;
  return (
    <time
      dateTime={data}
      className={cn(
        "inline-block -rotate-3 border-[1.5px] border-vinho px-2.5 py-0.5 font-texto text-[0.8125rem] leading-normal tracking-[0.08em] whitespace-nowrap text-vinho uppercase sm:text-sm",
        className,
      )}
    >
      {dataCurta(data)}
    </time>
  );
}
