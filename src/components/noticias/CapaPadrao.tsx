import type { CSSProperties } from "react";
import { cn } from "@/components/ui";

const ORNAMENTO = "#9c1e33";

function Ornamento({ arquivo, className }: { arquivo: "palmeta" | "floreio"; className: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("absolute bg-(--ornamento) [mask-size:100%_100%] [mask-repeat:no-repeat]", className)}
      style={{ maskImage: `url(/ornamentos/${arquivo}.svg)` }}
    />
  );
}

export function CapaPadrao({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("relative block overflow-hidden bg-vinho [container-type:size]", className)}
      style={{ "--ornamento": ORNAMENTO } as CSSProperties}
    >
      <span className="absolute inset-[6cqmin] border-[max(1px,0.7cqmin)] border-(--ornamento)" />

      <Ornamento arquivo="palmeta" className="top-[9cqmin] left-[9cqmin] size-[21cqmin]" />
      <Ornamento arquivo="palmeta" className="top-[9cqmin] right-[9cqmin] size-[21cqmin] -scale-x-100" />
      <Ornamento arquivo="palmeta" className="bottom-[9cqmin] left-[9cqmin] size-[21cqmin] -scale-y-100" />
      <Ornamento arquivo="palmeta" className="right-[9cqmin] bottom-[9cqmin] size-[21cqmin] rotate-180" />

      <Ornamento arquivo="floreio" className="top-[10cqmin] left-1/2 h-[8cqmin] w-[28cqmin] -translate-x-1/2" />
      <Ornamento arquivo="floreio" className="bottom-[10cqmin] left-1/2 h-[8cqmin] w-[28cqmin] -translate-x-1/2 -scale-y-100" />

      <span className="absolute inset-0 flex items-center justify-center font-titulo text-[17cqmin] tracking-[-0.03em] text-(--ornamento)">
        BPBL
      </span>
    </span>
  );
}
