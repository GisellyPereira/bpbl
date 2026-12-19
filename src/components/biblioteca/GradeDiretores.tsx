"use client";

import Image from "next/image";
import { useState } from "react";
import { Revelar } from "@/components/animacao";
import { Logo } from "@/components/layout/Logo";
import { Paginacao, Texto } from "@/components/ui";
import type { Diretor } from "@/lib/diretores";

const POR_PAGINA = 16;

function Retrato({ diretor }: { diretor: Diretor }) {
  return (
    <span className="relative flex aspect-[199/229] w-full items-center justify-center overflow-hidden rounded-[8px] bg-areia">
      {diretor.foto ? (
        <Image
          src={diretor.foto}
          alt=""
          fill
          sizes="(min-width: 1024px) 199px, (min-width: 640px) 30vw, 45vw"
          className="object-cover object-[center_25%]"
        />
      ) : (
        <Logo aria-hidden="true" className="h-auto w-[42%] text-tinta" />
      )}
    </span>
  );
}

export function GradeDiretores({ diretores }: { diretores: Diretor[] }) {
  const [pagina, setPagina] = useState(1);
  const totalPaginas = Math.ceil(diretores.length / POR_PAGINA);
  const visiveis = diretores.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA);

  const irPara = (numero: number) => {
    setPagina(numero);
    document.getElementById("diretores")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <ul
        key={pagina}
        className="mt-10 grid grid-cols-2 gap-x-4 gap-y-9 min-[640px]:grid-cols-3 sm:mt-14 sm:gap-x-8 sm:gap-y-12 lg:mt-[60px] lg:grid-cols-4 lg:gap-x-[80px] lg:gap-y-[50px]"
      >
        {visiveis.map((diretor) => (
          <Revelar as="li" efeito="subir" imediato key={diretor.id} className="flex flex-col items-center text-center">
            <Retrato diretor={diretor} />
            <Texto tom="cinza" className="mt-2.5 font-light">
              {diretor.numero}
            </Texto>
            <Texto tamanho="medio" tom="tinta" className="mt-1 max-w-[180px] leading-[1.1] text-balance">
              {diretor.nome}
            </Texto>
            <Texto tom="cinza" className="mt-1.5 font-light">
              {diretor.data}
            </Texto>
          </Revelar>
        ))}
      </ul>
      <Paginacao
        pagina={pagina}
        totalPaginas={totalPaginas}
        aoEscolher={irPara}
        rotulo="Páginas de diretores"
        className="pt-12 sm:pt-16"
      />
    </>
  );
}
