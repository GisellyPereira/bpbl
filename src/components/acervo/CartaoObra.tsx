import Link from "next/link";
import { CapaLivro, type CorLivro } from "@/components/livros";
import { anoOuSemData, type Obra } from "@/lib/acervo";

export function CartaoObra({ obra, cor }: { obra: Obra; cor: CorLivro }) {
  const complemento = obra.descricao ?? obra.categoria?.nome;

  return (
    <Link href={`/acervo/${obra.slug}?cor=${cor}`} className="group flex flex-col">
      <span className="block [container-type:inline-size] transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:-translate-y-2 group-focus-visible:-translate-y-2">
        <CapaLivro
          cor={cor}
          tamanhoSigla="11cqw"
          className="shadow-[-5cqw_6cqw_12.5cqw_0_rgb(108_96_76/0.8)] transition-shadow duration-500 group-hover:shadow-[-6.5cqw_9cqw_16cqw_0_rgb(108_96_76/0.75)]"
        />
      </span>
      <span className="mt-3 font-texto text-[13px] leading-none font-extralight text-[#7d746f] sm:mt-[14px] sm:text-[14.6px]">
        {anoOuSemData(obra.ano)}
      </span>
      <span className="mt-2 line-clamp-3 pb-[0.06em] font-titulo text-[clamp(1.25rem,1.75vw,1.5625rem)] leading-[1.2] font-medium tracking-[-0.01em] text-tinta transition-colors duration-300 group-hover:text-vinho sm:mt-3">
        {obra.titulo}
      </span>
      {complemento && (
        <span className="mt-1 line-clamp-2 pb-[0.06em] font-texto text-[13px] leading-[1.3] font-extralight text-[#7d746f] sm:text-[14.6px]">
          {complemento}
        </span>
      )}
    </Link>
  );
}
