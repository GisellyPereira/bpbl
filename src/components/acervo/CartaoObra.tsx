import Link from "next/link";
import { CapaFlutuante, type CorLivro } from "@/components/livros";
import { anoOuSemData, type Obra } from "@/lib/acervo";

export function CartaoObra({ obra, cor }: { obra: Obra; cor: CorLivro }) {
  const complemento = obra.descricao ?? obra.categoria?.nome;

  return (
    <Link
      href={`/acervo/${obra.slug}?cor=${cor}`}
      className="group flex flex-col"
    >
      <CapaFlutuante cor={cor} tamanhoSigla="11cqw" />
      <span className="mt-3 font-texto text-[0.8125rem] leading-none font-extralight text-[#7d746f] sm:mt-[14px] sm:text-[0.9125rem]">
        {anoOuSemData(obra.ano)}
      </span>
      <span className="mt-2 line-clamp-3 pb-[0.06em] font-titulo text-[clamp(1.25rem,1.75vw,1.5625rem)] leading-[1.2] font-medium tracking-[-0.01em] text-tinta transition-colors duration-300 group-hover:text-vinho sm:mt-3">
        {obra.titulo}
      </span>
      {complemento && (
        <span className="mt-1 line-clamp-2 pb-[0.06em] font-texto text-[0.8125rem] leading-[1.3] font-extralight text-[#7d746f] sm:text-[0.9125rem]">
          {complemento}
        </span>
      )}
    </Link>
  );
}
