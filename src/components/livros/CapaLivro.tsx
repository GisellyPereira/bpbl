import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/components/ui";

export const CORES_LIVRO = {
  vinho: {
    capa: "#820a1e",
    lombada: "#a31e34",
    sombra: "#590816",
    brilho: "#9c1f33",
    ornamento: "#9c1e33",
    sigla: "11cqw",
  },
  azul: {
    capa: "#163351",
    lombada: "#2a4c70",
    sombra: "#091827",
    brilho: "#2e5782",
    ornamento: "#2a4b6f",
    sigla: "11cqw",
  },
  amarelo: {
    capa: "#fae083",
    lombada: "#f9e292",
    sombra: "#c5af5e",
    brilho: "#fae28d",
    ornamento: "#ddc570",
    sigla: "6.53cqw",
  },
  creme: {
    capa: "#f6eada",
    lombada: "#fef2e3",
    sombra: "#c4b29a",
    brilho: "#fff9f0",
    ornamento: "#e1d3c1",
    sigla: "11cqw",
  },
  verde: {
    capa: "#1d4336",
    lombada: "#295747",
    sombra: "#0f271f",
    brilho: "#215140",
    ornamento: "#295747",
    sigla: "11cqw",
  },
  rosa: {
    capa: "#ecb7a7",
    lombada: "#fbccbe",
    sombra: "#a47c70",
    brilho: "#fad0c3",
    ornamento: "#d8a393",
    sigla: "11cqw",
  },
  terracota: {
    capa: "#a23c14",
    lombada: "#b9491c",
    sombra: "#69270d",
    brilho: "#c44e20",
    ornamento: "#b6481c",
    sigla: "11cqw",
  },
  celeste: {
    capa: "#557faa",
    lombada: "#6896c5",
    sombra: "#3e6184",
    brilho: "#6997c5",
    ornamento: "#6896c5",
    sigla: "11cqw",
  },
  laranja: {
    capa: "#f4a725",
    lombada: "#f8b74b",
    sombra: "#ac7211",
    brilho: "#f8bd5a",
    ornamento: "#d08f22",
    sigla: "11cqw",
  },
  salvia: {
    capa: "#96baa2",
    lombada: "#acceb8",
    sombra: "#597462",
    brilho: "#abd2b8",
    ornamento: "#7fa38b",
    sigla: "11cqw",
  },
} as const;

export type CorLivro = keyof typeof CORES_LIVRO;

type CapaLivroProps = {
  cor: CorLivro;
  tamanhoSigla?: string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

function Ornamento({
  arquivo,
  className,
}: {
  arquivo: string;
  className: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "absolute bg-(--ornamento) [mask-size:100%_100%] [mask-repeat:no-repeat]",
        className,
      )}
      style={{ maskImage: `url(/ornamentos/${arquivo}.svg)` }}
    />
  );
}

export function CapaLivro({ cor, tamanhoSigla, className, style, children }: CapaLivroProps) {
  const c = CORES_LIVRO[cor];
  return (
    <div
      aria-hidden="true"
      data-capa={cor}
      className={cn(
        "relative aspect-[306.485/499] w-full overflow-hidden [container-type:inline-size] rounded-[1.5cqw_1cqw_1cqw_1.5cqw]",
        className,
      )}
      style={
        {
          backgroundColor: c.capa,
          "--ornamento": c.ornamento,
          ...style,
        } as CSSProperties
      }
    >
      <span
        className="absolute inset-y-[-1.2%] left-0 w-[7%] rounded-r-[3px] shadow-[inset_0_0_7.7px_rgb(0_0_0/0.5)]"
        style={{ backgroundColor: c.lombada }}
      />
      <span
        className="absolute inset-y-0 left-[6.5%] w-[2%] blur-[3px]"
        style={{ backgroundColor: c.sombra }}
      />
      <span
        className="absolute inset-y-0 left-[8.5%] w-[0.5%] blur-[3.8px]"
        style={{ backgroundColor: c.brilho }}
      />
      <span className="absolute inset-y-0 left-0 w-[2%] bg-black/20 blur-[3px]" />

      <Ornamento
        arquivo="moldura"
        className="inset-[2.7%_4.38%_2.46%_10.99%]"
      />
      <Ornamento
        arquivo="palmeta"
        className="inset-[4.17%_64.89%_82.46%_13.34%]"
      />
      <Ornamento
        arquivo="palmeta"
        className="inset-[4.17%_6.74%_82.46%_71.5%] -scale-x-100"
      />
      <Ornamento
        arquivo="palmeta"
        className="inset-[82.65%_64.89%_3.98%_13.34%] -scale-y-100"
      />
      <Ornamento
        arquivo="palmeta"
        className="inset-[82.65%_6.74%_3.98%_71.5%] rotate-180"
      />
      <Ornamento
        arquivo="floreio"
        className="inset-[4.69%_31.82%_90.08%_38.43%]"
      />
      <Ornamento
        arquivo="floreio"
        className="inset-[90.27%_31.27%_4.51%_38.98%] -scale-y-100"
      />

      {children ?? (
        <span
          className="capa-sigla absolute top-[50.12%] left-[53.3%] -translate-x-1/2 -translate-y-1/2 font-titulo leading-none tracking-[-0.03em]"
          style={{ color: c.ornamento, fontSize: tamanhoSigla ?? c.sigla }}
        >
          BPBL
        </span>
      )}
    </div>
  );
}
