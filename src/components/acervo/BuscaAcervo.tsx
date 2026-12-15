"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useOptimistic, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { Botao, cn } from "@/components/ui";
import type { Categoria, Sugestao } from "@/lib/acervo";
import { enderecoDoAcervo } from "./endereco";
import { IconeFechar, IconeFiltros, IconeLupa } from "./Icones";
import { PainelCategorias } from "./PainelCategorias";
import { useTransicaoAcervo } from "./TransicaoAcervo";

type BuscaAcervoProps = {
  busca: string;
  categoria?: string;
  categorias: Categoria[];
};

const ESPERA_DAS_SUGESTOES = 250;
const TEXTO_DE_EXEMPLO = "Pesquise pelo título ou autor";
const TEXTO_DE_EXEMPLO_CURTO = "Título ou autor";
const MINIMO_PARA_SUGERIR = 2;

export function BuscaAcervo({ busca, categoria, categorias }: BuscaAcervoProps) {
  const router = useRouter();
  const { navegar: navegarNoAcervo } = useTransicaoAcervo();
  const [categoriaVisivel, mostrarCategoria] = useOptimistic(categoria);
  const idLista = useId();
  const raiz = useRef<HTMLDivElement>(null);
  const campo = useRef<HTMLInputElement>(null);
  const lista = useRef<HTMLUListElement>(null);
  const [termo, setTermo] = useState(busca);
  const [sugestoes, setSugestoes] = useState<Sugestao[]>([]);
  const [sugerindo, setSugerindo] = useState(false);
  const [destaque, setDestaque] = useState(-1);
  const [filtrosAbertos, setFiltrosAbertos] = useState(false);
  const [exemplo, setExemplo] = useState(TEXTO_DE_EXEMPLO);

  const escolhida = categorias.find((item) => item.slug === categoriaVisivel);
  const listaVisivel = sugerindo && termo.trim().length >= MINIMO_PARA_SUGERIR && sugestoes.length > 0;

  useEffect(() => {
    const consulta = termo.trim();
    if (!sugerindo || consulta.length < MINIMO_PARA_SUGERIR) return;

    const controle = new AbortController();
    const espera = setTimeout(async () => {
      try {
        const resposta = await fetch(`/acervo/sugestoes?q=${encodeURIComponent(consulta)}`, {
          signal: controle.signal,
        });
        if (!resposta.ok) return;
        setSugestoes(await resposta.json());
        setDestaque(-1);
      } catch {}
    }, ESPERA_DAS_SUGESTOES);

    return () => {
      clearTimeout(espera);
      controle.abort();
    };
  }, [termo, sugerindo]);

  useEffect(() => {
    const elemento = campo.current;
    if (!elemento) return;
    const medidor = document.createElement("canvas").getContext("2d");
    const ajustar = () => {
      if (!medidor) return;
      const estilo = getComputedStyle(elemento);
      medidor.font = `${estilo.fontWeight} ${estilo.fontSize} ${estilo.fontFamily}`;
      const cabe = medidor.measureText(TEXTO_DE_EXEMPLO).width <= elemento.clientWidth;
      setExemplo(cabe ? TEXTO_DE_EXEMPLO : TEXTO_DE_EXEMPLO_CURTO);
    };
    const observador = new ResizeObserver(ajustar);
    observador.observe(elemento);
    document.fonts.ready.then(ajustar);
    return () => observador.disconnect();
  }, []);

  useEffect(() => {
    const caixa = lista.current;
    const item = destaque >= 0 ? caixa?.children[destaque] : null;
    if (!caixa || !(item instanceof HTMLElement)) return;
    if (item.offsetTop < caixa.scrollTop) caixa.scrollTop = item.offsetTop;
    const fimDoItem = item.offsetTop + item.offsetHeight;
    if (fimDoItem > caixa.scrollTop + caixa.clientHeight) caixa.scrollTop = fimDoItem - caixa.clientHeight;
  }, [destaque]);

  useEffect(() => {
    const fecharAoClicarFora = (evento: PointerEvent) => {
      if (raiz.current?.contains(evento.target as Node)) return;
      setSugerindo(false);
      setFiltrosAbertos(false);
    };
    document.addEventListener("pointerdown", fecharAoClicarFora);
    return () => document.removeEventListener("pointerdown", fecharAoClicarFora);
  }, []);

  const navegar = (categoriaEscolhida: string | undefined, busca = termo) => {
    setSugerindo(false);
    setFiltrosAbertos(false);
    navegarNoAcervo(enderecoDoAcervo({ busca, categoria: categoriaEscolhida }, "#obras"), () =>
      mostrarCategoria(categoriaEscolhida),
    );
  };

  const escolherCategoria = (categoriaEscolhida: string | undefined) => {
    setTermo("");
    navegar(categoriaEscolhida, "");
  };

  const enviar = (evento: FormEvent) => {
    evento.preventDefault();
    navegar(categoriaVisivel);
  };

  const navegarPelasSugestoes = (evento: KeyboardEvent<HTMLInputElement>) => {
    if (evento.key === "Escape") {
      setSugerindo(false);
      setFiltrosAbertos(false);
      return;
    }
    if (!listaVisivel) return;
    if (evento.key === "ArrowDown" || evento.key === "ArrowUp") {
      evento.preventDefault();
      const passo = evento.key === "ArrowDown" ? 1 : -1;
      setDestaque((atual) => (atual + passo + sugestoes.length) % sugestoes.length);
    }
    if (evento.key === "Enter" && destaque >= 0) {
      evento.preventDefault();
      setSugerindo(false);
      router.push(sugestoes[destaque].href);
    }
  };

  return (
    <div ref={raiz} className="relative mx-auto w-full max-w-[780px] text-left">
      <div className="flex gap-2">
        <form
          role="search"
          onSubmit={enviar}
          className={cn(
            "relative z-30 flex min-w-0 flex-1 items-center gap-2 sm:h-[58px] sm:gap-0 sm:rounded-[10px] sm:bg-[#fffdf8] sm:pr-[7.5px] sm:shadow-[0_24px_30px_-28px_#2a201bcc]",
            listaVisivel && "sm:rounded-b-none",
          )}
        >
          <label className="flex h-[46px] min-w-0 flex-1 cursor-text items-center gap-2.5 rounded-md border border-pauta bg-[#fffdf8] px-3 sm:h-full sm:gap-3.5 sm:border-0 sm:bg-transparent sm:pr-3.5 sm:pl-[22px]">
            <IconeLupa className="size-[15px] shrink-0 text-borda sm:size-[17px]" />
            <span className="sr-only">Pesquisar no acervo</span>
            {escolhida && (
              <button
                type="button"
                onClick={() => navegar(undefined)}
                aria-label={`Remover filtro: ${escolhida.nome}`}
                className="flex shrink-0 items-center gap-1.5 rounded-[3px] bg-papel px-2 py-1 font-texto text-[13px] leading-none font-extralight text-[#7d746f] transition-colors hover:bg-areia hover:text-tinta"
              >
                <IconeFechar className="size-[7px] shrink-0" />
                <span className="whitespace-nowrap">{escolhida.nomeCurto}</span>
              </button>
            )}
            <input
              ref={campo}
              type="search"
              name="q"
              value={termo}
              autoComplete="off"
              role="combobox"
              aria-expanded={listaVisivel}
              aria-controls={idLista}
              aria-autocomplete="list"
              aria-activedescendant={destaque >= 0 ? `${idLista}-${destaque}` : undefined}
              placeholder={exemplo}
              onChange={(evento) => {
                setTermo(evento.target.value);
                setSugerindo(true);
              }}
              onFocus={() => setSugerindo(true)}
              onKeyDown={navegarPelasSugestoes}
              className="h-full min-w-0 flex-1 bg-transparent font-texto text-[14px] font-extralight text-tinta caret-vinho placeholder:text-borda focus:outline-none sm:text-base [&::-webkit-search-cancel-button]:appearance-none"
            />
          </label>
          <Botao
            type="submit"
            variante="amarelo"
            className="shrink-0 rounded-md [--altura:46px] [--recuo:10px] sm:[--altura:43px] sm:[--recuo:30px]"
          >
            <span className="text-[13px] leading-none font-extralight tracking-normal uppercase sm:text-base">Buscar</span>
          </Botao>
        </form>

        <button
          type="button"
          aria-expanded={filtrosAbertos}
          aria-label="Filtrar por categoria"
          onClick={() => {
            setSugerindo(false);
            setFiltrosAbertos((aberto) => !aberto);
          }}
          className={cn(
            "relative z-50 flex size-[46px] shrink-0 items-center justify-center rounded-md border transition-colors duration-300 sm:size-[43px] sm:self-center xl:absolute xl:top-[7.5px] xl:left-[calc(100%+8px)]",
            filtrosAbertos || escolhida
              ? "border-vinho bg-vinho text-[#fffdf8]"
              : "border-tinta bg-papel text-tinta hover:bg-areia",
          )}
        >
          <IconeFiltros className="h-[13px] w-4" />
        </button>
      </div>

      {listaVisivel && (
        <ul
          ref={lista}
          id={idLista}
          role="listbox"
          aria-label="Sugestões de obras"
          data-lenis-prevent
          className="mt-2 max-h-[232px] divide-y divide-pauta overflow-y-auto overscroll-contain rounded-md border border-pauta bg-[#fffdf8] [scrollbar-color:#d8cdbe_transparent] [scrollbar-width:thin] sm:max-h-[188px] sm:absolute sm:top-[58px] sm:right-[51px] sm:left-0 sm:z-30 sm:mt-0 sm:divide-y-0 sm:rounded-t-none sm:rounded-b-[10px] sm:border-0 sm:pb-2.5 sm:shadow-[0_24px_30px_-28px_#2a201bcc] xl:right-0"
        >
          {sugestoes.map((sugestao, indice) => (
            <li
              key={sugestao.href}
              id={`${idLista}-${indice}`}
              role="option"
              aria-selected={indice === destaque}
            >
              <a
                href={sugestao.href}
                onClick={(evento) => {
                  evento.preventDefault();
                  setSugerindo(false);
                  router.push(sugestao.href);
                }}
                onMouseEnter={() => setDestaque(indice)}
                className={cn(
                  "block px-3 py-2.5 font-texto text-[14px] leading-[1.3] font-extralight text-[#7d746f] transition-colors duration-200 sm:mx-[11px] sm:rounded-md sm:px-[14px] sm:py-[9px] sm:text-base sm:leading-[1.35]",
                  indice === destaque && "bg-amarelo-claro/70 text-tinta",
                )}
              >
                {sugestao.titulo}
              </a>
            </li>
          ))}
        </ul>
      )}

      {filtrosAbertos && (
        <PainelCategorias categorias={categorias} escolhida={categoriaVisivel} onEscolher={escolherCategoria} />
      )}
    </div>
  );
}
