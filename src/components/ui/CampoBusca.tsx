"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode, type RefObject } from "react";
import { Botao } from "./Botao";
import { BotaoLimpar } from "./BotaoLimpar";
import { cn } from "./cn";
import { ListaSugestoes } from "./ListaSugestoes";
import { useSugestoes } from "./useSugestoes";

type CampoBuscaProps = {
  action?: string;
  nome?: string;
  rotulo?: string;
  placeholder?: string;
  placeholderCurto?: string;
  sugestoes?: string | null;
  termo?: string;
  onTermo?: (termo: string) => void;
  onPesquisar?: (termo: string) => void;
  onLimpar?: () => void;
  onFechar?: () => void;
  antesDoCampo?: ReactNode;
  aoLado?: ReactNode;
  children?: ReactNode;
  className?: string;
};

const estiloDoTexto =
  "py-1 font-texto text-[0.875rem] leading-[1.8] font-extralight text-tinta sm:text-base";

function IconeLupa({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 17 17" fill="none" stroke="currentColor" strokeWidth={1.375} aria-hidden="true" className={className}>
      <circle cx="7.4375" cy="7.4375" r="4.6042" />
      <path d="M10.9792 10.9792 14.875 14.875" />
    </svg>
  );
}

function usePlaceholderQueCabe(campo: RefObject<HTMLInputElement | null>, longo: string, curto?: string) {
  const [texto, setTexto] = useState(longo);

  useEffect(() => {
    const elemento = campo.current;
    if (!elemento || !curto) return;
    const medidor = document.createElement("canvas").getContext("2d");
    const ajustar = () => {
      if (!medidor) return;
      const estilo = getComputedStyle(elemento);
      medidor.font = `${estilo.fontWeight} ${estilo.fontSize} ${estilo.fontFamily}`;
      const cabe = (texto: string) => medidor.measureText(texto).width * 1.08 + 8 <= elemento.clientWidth;
      setTexto(cabe(longo) ? longo : cabe(curto) ? curto : "");
    };
    const observador = new ResizeObserver(ajustar);
    observador.observe(elemento);
    document.fonts.ready.then(ajustar);
    return () => observador.disconnect();
  }, [campo, longo, curto]);

  return texto;
}

export function CampoBusca({
  action = "/acervo",
  nome = "q",
  rotulo = "Pesquisar no acervo",
  placeholder = "Pesquise pelo título ou autor",
  placeholderCurto = "Título ou autor",
  sugestoes: enderecoDasSugestoes = "/acervo/sugestoes",
  termo: termoControlado,
  onTermo,
  onPesquisar,
  onLimpar,
  onFechar,
  antesDoCampo,
  aoLado,
  children,
  className,
}: CampoBuscaProps) {
  const raiz = useRef<HTMLDivElement>(null);
  const campo = useRef<HTMLInputElement>(null);
  const [termoProprio, setTermoProprio] = useState("");
  const termo = termoControlado ?? termoProprio;
  const mudarTermo = onTermo ?? setTermoProprio;
  const sugestoes = useSugestoes(enderecoDasSugestoes, termo);
  const { fechar: fecharSugestoes } = sugestoes;
  const exemplo = usePlaceholderQueCabe(campo, placeholder, placeholderCurto);
  const espelho = useRef<HTMLSpanElement>(null);

  const acompanharTexto = () =>
    requestAnimationFrame(() => {
      const elemento = campo.current;
      const texto = espelho.current;
      if (!elemento || !texto) return;
      const no = texto.firstChild;
      if (document.activeElement === elemento && elemento.value && no?.nodeType === Node.TEXT_NODE) {
        const trecho = document.createRange();
        const posicao = Math.min(elemento.selectionEnd ?? 0, no.textContent?.length ?? 0);
        trecho.setStart(no, posicao);
        trecho.setEnd(no, posicao);
        const cursor = trecho.getBoundingClientRect().left - texto.getBoundingClientRect().left;
        const folga = 2;
        if (cursor - elemento.scrollLeft > elemento.clientWidth - folga)
          elemento.scrollLeft = cursor - elemento.clientWidth + folga;
        else if (cursor < elemento.scrollLeft) elemento.scrollLeft = cursor;
      }
      texto.style.transform = `translateX(${-elemento.scrollLeft}px)`;
    });

  useEffect(() => {
    acompanharTexto();
  }, [termo]);

  useEffect(() => {
    const fecharAoClicarFora = (evento: PointerEvent) => {
      if (raiz.current?.contains(evento.target as Node)) return;
      fecharSugestoes();
      onFechar?.();
    };
    document.addEventListener("pointerdown", fecharAoClicarFora);
    return () => document.removeEventListener("pointerdown", fecharAoClicarFora);
  }, [fecharSugestoes, onFechar]);

  const enviar = (evento: FormEvent) => {
    if (!onPesquisar) return;
    evento.preventDefault();
    fecharSugestoes();
    onPesquisar(termo);
  };

  const limpar = () => {
    mudarTermo("");
    campo.current?.focus();
    onLimpar?.();
  };

  const aoTeclar = (evento: KeyboardEvent<HTMLInputElement>) => {
    if (evento.key === "Escape") onFechar?.();
    sugestoes.propsDoCampo.onKeyDown(evento);
  };

  return (
    <div ref={raiz} className={cn("relative mx-auto w-full max-w-[780px] text-left", className)}>
      <div className="flex gap-2 max-[359px]:flex-wrap">
        <form
          role="search"
          action={action}
          method="get"
          onSubmit={enviar}
          className={cn(
            "relative z-30 flex min-w-0 flex-1 items-center gap-2 max-[359px]:contents sm:h-[58px] sm:gap-0 sm:rounded-[10px] sm:bg-[#fffdf8] sm:pr-[7.5px] sm:shadow-[0_24px_30px_-28px_#2a201bcc]",
            sugestoes.visivel && "sm:rounded-b-none",
          )}
        >
          <label className="flex h-[46px] min-w-0 flex-1 cursor-text max-[359px]:basis-full items-center gap-2.5 rounded-md border border-pauta bg-[#fffdf8] px-3 sm:h-full sm:gap-3.5 sm:border-0 sm:bg-transparent sm:pr-3.5 sm:pl-[22px]">
            <IconeLupa className="size-[15px] shrink-0 text-borda sm:size-[17px]" />
            <span className="sr-only">{rotulo}</span>
            {antesDoCampo && <span className="flex min-w-0 max-w-[55%] shrink sm:max-w-[45%]">{antesDoCampo}</span>}
            <span className="relative flex h-full min-w-0 flex-1 items-center">
              <input
                ref={campo}
                type="search"
                spellCheck={false}
                autoCorrect="off"
                autoCapitalize="off"
                name={nome}
                value={termo}
                {...sugestoes.propsDoCampo}
                onKeyDown={aoTeclar}
                placeholder={exemplo}
                onChange={(evento) => {
                  mudarTermo(evento.target.value);
                  sugestoes.abrir();
                  acompanharTexto();
                }}
                onScroll={acompanharTexto}
                onSelect={acompanharTexto}
                onKeyUp={acompanharTexto}
                onFocus={acompanharTexto}
                className={cn(estiloDoTexto, "relative h-full w-full appearance-none bg-transparent text-transparent caret-vinho placeholder:text-transparent selection:bg-vinho/15 selection:text-transparent focus:outline-none [&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none")}
              />
              <span
                aria-hidden="true"
                className={cn(estiloDoTexto, "pointer-events-none absolute inset-0 flex items-center overflow-hidden whitespace-pre", !termo && "text-borda")}
              >
                <span ref={espelho} className="py-1">
                  {termo || exemplo}
                </span>
              </span>
            </span>
            {termo && <BotaoLimpar onLimpar={limpar} />}
          </label>
          <Botao
            type="submit"
            variante="amarelo"
            className="shrink-0 rounded-md [--altura:46px] [--recuo:10px] max-[359px]:flex-1 sm:[--altura:43px] sm:[--recuo:30px]"
          >
            <span className="text-[0.8125rem] leading-none font-extralight tracking-normal uppercase sm:text-base">Buscar</span>
          </Botao>
        </form>
        {aoLado}
      </div>

      <ListaSugestoes sugestoes={sugestoes} className={cn("sm:top-[58px] sm:right-0", Boolean(aoLado) && "sm:right-[51px] xl:right-0")} />
      {children}
    </div>
  );
}
