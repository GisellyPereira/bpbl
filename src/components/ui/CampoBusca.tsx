"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Botao } from "./Botao";
import { cn } from "./cn";

type CampoBuscaProps = {
  action?: string;
  nome?: string;
  placeholder?: string;
  rotulo?: string;
  textoBotao?: string;
  className?: string;
};

export function CampoBusca({
  action = "/acervo",
  nome = "q",
  placeholder = "Pesquise pelo título ou autor",
  rotulo = "Pesquisar no acervo",
  textoBotao = "Pesquisar no acervo",
  className,
}: CampoBuscaProps) {
  const campo = useRef<HTMLInputElement>(null);
  const [preenchido, setPreenchido] = useState(false);

  return (
    <form
      role="search"
      action={action}
      method="get"
      className={cn(
        "flex w-full flex-wrap items-center gap-x-3 gap-y-1.5 rounded-md bg-papel-claro p-1.5 pl-3.5 min-[360px]:flex-nowrap sm:pl-[18px] shadow-[0_14px_22px_-18px_rgb(42_32_27/0.45),0_0_0_0_transparent] transition-[box-shadow,translate] duration-500 ease-out focus-within:-translate-y-0.5 focus-within:shadow-[0_18px_26px_-18px_rgb(42_32_27/0.55),0_0_0_1px_var(--color-vinho)]",
        className,
      )}
    >
      <Image src="/icones/busca.svg" alt="" width={16} height={16} className="shrink-0" />
      <label htmlFor="campo-busca" className="sr-only">
        {rotulo}
      </label>
      <input
        id="campo-busca"
        type="search"
        name={nome}
        ref={campo}
        placeholder={placeholder}
        onChange={(evento) => setPreenchido(evento.target.value !== "")}
        className="h-9 min-w-0 flex-1 text-ellipsis bg-transparent font-texto text-sm sm:text-[15px] lg:h-10 lg:text-[17px] text-tinta caret-vinho placeholder:text-cinza placeholder:transition-opacity placeholder:duration-300 focus:outline-none focus:placeholder:opacity-60 [&::-webkit-search-cancel-button]:appearance-none"
      />
      {preenchido && (
        <button
          type="button"
          aria-label="Limpar pesquisa"
          onClick={() => {
            if (!campo.current) return;
            campo.current.value = "";
            campo.current.focus();
            setPreenchido(false);
          }}
          className="-mx-1.5 flex size-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300 hover:bg-areia"
        >
          <Image src="/icones/limpar.svg" alt="" width={16} height={16} />
        </button>
      )}
      <Botao type="submit" variante="amarelo" versalete className="w-full shrink-0 min-[360px]:w-auto sm:[--altura:2.25rem] sm:[--recuo:14px] lg:[--altura:2.625rem] lg:[--recuo:20px]">
        <span className="hidden lg:inline">{textoBotao}</span>
        <span className="lg:hidden">Buscar</span>
      </Botao>
    </form>
  );
}
