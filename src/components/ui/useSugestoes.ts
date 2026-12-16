"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

export type SugestaoBusca = {
  titulo: string;
  href: string;
};

const ESPERA = 250;
const MINIMO = 2;

export function useSugestoes(endereco: string | null | undefined, termo: string) {
  const router = useRouter();
  const id = useId();
  const lista = useRef<HTMLUListElement>(null);
  const [aberta, setAberta] = useState(false);
  const [sugestoes, setSugestoes] = useState<SugestaoBusca[]>([]);
  const [destaque, setDestaque] = useState(-1);

  const consulta = termo.trim();
  const visivel = Boolean(endereco) && aberta && consulta.length >= MINIMO && sugestoes.length > 0;

  useEffect(() => {
    if (!endereco || !aberta || consulta.length < MINIMO) return;
    const controle = new AbortController();
    const espera = setTimeout(async () => {
      try {
        const resposta = await fetch(`${endereco}?q=${encodeURIComponent(consulta)}`, { signal: controle.signal });
        if (!resposta.ok) return;
        setSugestoes(await resposta.json());
        setDestaque(-1);
      } catch {}
    }, ESPERA);
    return () => {
      clearTimeout(espera);
      controle.abort();
    };
  }, [endereco, consulta, aberta]);

  useEffect(() => {
    const caixa = lista.current;
    const item = destaque >= 0 ? caixa?.children[destaque] : null;
    if (!caixa || !(item instanceof HTMLElement)) return;
    if (item.offsetTop < caixa.scrollTop) caixa.scrollTop = item.offsetTop;
    const fimDoItem = item.offsetTop + item.offsetHeight;
    if (fimDoItem > caixa.scrollTop + caixa.clientHeight) caixa.scrollTop = fimDoItem - caixa.clientHeight;
  }, [destaque]);

  const abrir = useCallback(() => setAberta(true), []);
  const fechar = useCallback(() => setAberta(false), []);

  const ir = (href: string) => {
    setAberta(false);
    router.push(href);
  };

  const aoTeclar = (evento: KeyboardEvent<HTMLInputElement>) => {
    if (evento.key === "Escape") {
      fechar();
      return;
    }
    if (!visivel) return;
    if (evento.key === "ArrowDown" || evento.key === "ArrowUp") {
      evento.preventDefault();
      const passo = evento.key === "ArrowDown" ? 1 : -1;
      setDestaque((atual) => (atual + passo + sugestoes.length) % sugestoes.length);
    }
    if (evento.key === "Enter" && destaque >= 0) {
      evento.preventDefault();
      ir(sugestoes[destaque].href);
    }
  };

  const propsDoCampo = {
    role: "combobox",
    autoComplete: "off",
    "aria-expanded": visivel,
    "aria-controls": id,
    "aria-autocomplete": "list" as const,
    "aria-activedescendant": destaque >= 0 ? `${id}-${destaque}` : undefined,
    onFocus: abrir,
    onKeyDown: aoTeclar,
  };

  return { id, lista, visivel, sugestoes, destaque, setDestaque, abrir, fechar, ir, propsDoCampo };
}

export type Sugestoes = ReturnType<typeof useSugestoes>;
