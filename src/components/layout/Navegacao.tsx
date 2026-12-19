"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";
import { cn, Rotulo } from "@/components/ui";
import { BIBLIOTECA } from "@/conteudo/biblioteca";
import { NAVEGACAO_PRINCIPAL } from "@/conteudo/navegacao";
import { ControlesAcessibilidade } from "./ControlesAcessibilidade";
import { IconeInstagram } from "./IconeInstagram";
import { MarcadorPagina } from "./MarcadorPagina";

const ALTURA_TOPO = 67;

type FitaDaPaginaProps = {
  href: string;
  rotulo: string;
};

function FitaDaPagina({ href, rotulo }: FitaDaPaginaProps) {
  const [anterior, setAnterior] = useState(href);
  const [trocou, setTrocou] = useState(false);
  if (href !== anterior) {
    setAnterior(href);
    setTrocou(true);
  }

  return (
    <div className="marcador-entrada fixed top-0 right-[78px] z-40 hidden lg:block">
      <div key={href} className={cn(trocou && "marcador-troca")}>
        <MarcadorPagina rotulo={rotulo} />
      </div>
    </div>
  );
}

function useSombraAoRolar() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const barra = ref.current;
    if (!barra) return;
    const atualizar = () =>
      barra.toggleAttribute("data-rolado", window.scrollY >= ALTURA_TOPO - 1);
    atualizar();
    window.addEventListener("scroll", atualizar, { passive: true });
    return () => window.removeEventListener("scroll", atualizar);
  }, []);

  return ref;
}

const assinarNada = () => () => {};

function useMontado() {
  return useSyncExternalStore(
    assinarNada,
    () => true,
    () => false,
  );
}

function useEntradaAoTrocarDePagina(caminho: string, barra: RefObject<HTMLElement | null>) {
  const anterior = useRef(caminho);

  useEffect(() => {
    if (anterior.current === caminho) return;
    anterior.current = caminho;
    const cabecalho = barra.current?.closest("header");
    if (!cabecalho) return;
    cabecalho.classList.remove("cabecalho-entrada");
    void cabecalho.offsetWidth;
    cabecalho.classList.add("cabecalho-entrada");
  }, [caminho, barra]);
}

function estaAtivo(caminho: string, href: string) {
  return href === "/" ? caminho === "/" : caminho.startsWith(href);
}

export function Navegacao() {
  const caminho = usePathname();
  const [aberto, setAberto] = useState(false);
  const barra = useSombraAoRolar();
  useEntradaAoTrocarDePagina(caminho, barra);
  const atual = NAVEGACAO_PRINCIPAL.find((item) =>
    estaAtivo(caminho, item.href),
  );
  const montado = useMontado();

  useEffect(() => {
    if (!aberto) return;
    const raiz = document.documentElement;
    const anterior = raiz.style.overflow;
    raiz.style.overflow = "hidden";
    window.dispatchEvent(new Event("rolagem:pausar"));
    const aoTeclar = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") setAberto(false);
    };
    const aoRedimensionar = () => {
      if (window.matchMedia("(min-width: 64rem)").matches) setAberto(false);
    };
    window.addEventListener("keydown", aoTeclar);
    window.addEventListener("resize", aoRedimensionar);
    return () => {
      raiz.style.overflow = anterior;
      window.dispatchEvent(new Event("rolagem:retomar"));
      window.removeEventListener("keydown", aoTeclar);
      window.removeEventListener("resize", aoRedimensionar);
    };
  }, [aberto]);

  return (
    <>
      <button
        type="button"
        aria-expanded={aberto}
        aria-controls="menu-movel"
        onClick={() => setAberto((valor) => !valor)}
        data-aberto={aberto || undefined}
        className="hamburguer absolute top-[10px] left-2 z-50 flex size-9 flex-col items-center justify-center gap-[5px] lg:hidden"
      >
        <span className="sr-only">{aberto ? "Fechar menu" : "Abrir menu"}</span>
        <span aria-hidden="true" className="hamburguer-linha" />
        <span aria-hidden="true" className="hamburguer-linha" />
        <span aria-hidden="true" className="hamburguer-linha" />
      </button>

      <nav
        ref={barra}
        aria-label="Principal"
        className="border-t border-borda/40 bg-papel transition-shadow duration-500 ease-out data-rolado:shadow-[0_8px_20px_-14px_rgba(42,33,28,0.22)] lg:border-0"
      >
        <ul
          id="menu-principal"
          className={cn(
            "hidden lg:flex lg:min-h-[58px] lg:flex-row lg:flex-wrap lg:items-center lg:justify-center lg:gap-x-[clamp(18px,2.2vw,31.68px)] lg:gap-y-0.5 lg:px-[150px] lg:py-1",
          )}
        >
          {NAVEGACAO_PRINCIPAL.map((item, indice) => {
            const ativo = item === atual;
            return (
              <li
                key={item.href}
                data-entrada
                style={
                  { "--atraso": `${380 + indice * 70}ms` } as CSSProperties
                }
              >
                <Link
                  href={item.href}
                  aria-current={ativo ? "page" : undefined}
                  className={cn(
                    "inline-block py-1.5 font-texto text-[1.0625rem] font-extralight underline decoration-1 underline-offset-[5px] transition-[color,text-decoration-color] duration-300 ease-out hover:text-vinho",
                    ativo
                      ? "text-vinho decoration-current"
                      : "text-cinza decoration-transparent hover:decoration-vinho/40",
                  )}
                >
                  {item.rotulo}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {montado &&
        createPortal(
          <div
            id="menu-movel"
            data-aberto={aberto || undefined}
            aria-hidden={!aberto}
            inert={!aberto}
            data-lenis-prevent
            className="menu-movel fixed inset-x-0 top-14 bottom-0 z-[60] flex flex-col overflow-y-auto overscroll-contain bg-papel lg:hidden"
          >
            <nav
              aria-label="Principal no celular"
              className="flex flex-1 flex-col px-6 pt-6 pb-8"
            >
              <ol className="flex flex-col">
                {NAVEGACAO_PRINCIPAL.map((item, indice) => {
                  const ativo = item === atual;
                  return (
                    <li
                      key={item.href}
                      className="menu-movel-item border-b border-linha"
                      style={{ "--i": indice } as CSSProperties}
                    >
                      <Link
                        href={item.href}
                        aria-current={ativo ? "page" : undefined}
                        onClick={() => setAberto(false)}
                        className="group flex items-baseline gap-3.5 py-3.5"
                      >
                        <span className="w-5 font-texto text-[0.6875rem] tabular-nums text-cinza">
                          {String(indice + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={cn(
                            "font-titulo text-[clamp(1.0625rem,4.4vw,1.375rem)] leading-none transition-[color,translate] duration-300 ease-out group-hover:translate-x-1.5",
                            ativo
                              ? "text-vinho italic"
                              : "text-tinta group-hover:text-vinho",
                          )}
                        >
                          {item.rotulo}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ol>

              <div
                className="menu-movel-item mt-auto flex items-center justify-between gap-4 pt-10"
                style={{ "--i": NAVEGACAO_PRINCIPAL.length } as CSSProperties}
              >
                <Rotulo tracos="nenhum" tom="cinza">
                  {BIBLIOTECA.subtitulo}
                </Rotulo>
                <ControlesAcessibilidade className="shrink-0" />
                <a
                  href={BIBLIOTECA.contato.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram da Biblioteca (abre em nova aba)"
                  className="text-cinza transition-colors duration-300 hover:text-tinta"
                >
                  <IconeInstagram />
                </a>
              </div>
            </nav>
          </div>,
          document.body,
        )}

      {montado && atual && createPortal(<FitaDaPagina href={atual.href} rotulo={atual.rotulo} />, document.body)}
    </>
  );
}
