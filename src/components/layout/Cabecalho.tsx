import Link from "next/link";
import { BIBLIOTECA } from "@/conteudo/biblioteca";
import { ControlesAcessibilidade } from "./ControlesAcessibilidade";
import { IconeInstagram } from "./IconeInstagram";
import { Logo } from "./Logo";
import { Navegacao } from "./Navegacao";

export function Cabecalho() {
  return (
    <header className="cabecalho-entrada relative z-30 lg:sticky lg:-top-[67px]">
      <div className="relative flex h-14 lg:h-[67px] items-center justify-center border-b border-borda/70 bg-papel/95 backdrop-blur-sm">
        <p data-entrada className="[--atraso:200ms] absolute left-[max(1.5rem,calc(50%-520px))] hidden items-center gap-1.5 font-texto text-[0.75rem] font-extralight uppercase tracking-[0.08em] text-cinza lg:flex">
          <span aria-hidden="true" className="size-0.5 rounded-full bg-cinza" />
          {BIBLIOTECA.subtitulo}
        </p>

        <Link href="/" data-entrada="logo" className="text-tinta [--atraso:120ms]" aria-label={`${BIBLIOTECA.nome}, página inicial`}>
          <Logo className="h-8 w-[65px] lg:h-[42px] lg:w-[85px]" />
        </Link>

        <div
          data-entrada
          className="[--atraso:300ms] absolute right-4 flex items-center gap-3 lg:right-[max(10rem,calc(50%-522px))] lg:gap-[18px]"
        >
          <a
            href={BIBLIOTECA.contato.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram da Biblioteca (abre em nova aba)"
            className="flex size-[23px] items-center justify-center rounded-[6px] text-cinza transition-[background-color,color] duration-300 ease-out hover:bg-[#dedbd5] hover:text-tinta"
          >
            <IconeInstagram />
          </a>
          <ControlesAcessibilidade className="hidden lg:flex lg:gap-[10px]" />
        </div>
      </div>

      <Navegacao />
    </header>
  );
}
