import { cn, ImagemCarregavel } from "@/components/ui";
import type { Imagem } from "@/lib/noticias/tipos";
import { CapaPadrao } from "./CapaPadrao";

type CapaCartazProps = {
  imagem?: Imagem;
  proporcao?: number;
  sizes: string;
  prioridade?: boolean;
  className?: string;
};

export function CapaCartaz({ imagem, proporcao = 1, sizes, prioridade, className }: CapaCartazProps) {
  return (
    <div className={cn("w-full [container-type:inline-size]", className)}>
      <div
        className="relative mr-[2.73cqw] mb-[2.73cqw]"
        style={{ aspectRatio: String(proporcao) }}
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 translate-[2.73cqw] border border-linha bg-bege transition-transform duration-500 ease-out group-hover:translate-[3.6cqw]"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 translate-[1.36cqw] border border-linha bg-bege transition-transform duration-500 ease-out group-hover:translate-[1.8cqw]"
        />
        <div className="absolute inset-0 overflow-hidden bg-slot transition-transform duration-500 ease-out group-hover:-translate-[0.5cqw]">
          {!imagem && <CapaPadrao className="absolute inset-0" />}
          {imagem && (
            <ImagemCarregavel
              src={imagem.src}
              alt={imagem.alt}
              fill
              sizes={sizes}
              priority={prioridade}
              classeMoldura="absolute inset-0"
              className="object-cover"
            />
          )}
          <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[2.27cqw] bg-vinho-escuro" />
        </div>
      </div>
    </div>
  );
}
