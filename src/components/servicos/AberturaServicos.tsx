import type { CSSProperties } from "react";
import { Revelar } from "@/components/animacao";
import { Container, Enfase, Subtitulo, Titulo } from "@/components/ui";
import { ESTANTE_SERVICOS } from "@/conteudo/servicos";
import "./servicos.css";

function Estante() {
  return (
    <nav
      aria-label="Serviços da Biblioteca"
      className="relative mx-auto mt-10 w-full max-w-[620px] [container-type:inline-size] sm:mt-[56px]"
    >
      <Revelar
        as="ul"
        efeito="livros"
        className="flex items-end justify-center gap-[4em] text-[length:min(1px,calc(100cqw/340))]"
      >
        {ESTANTE_SERVICOS.map((livro, indice) => (
          <li
            data-livro
            key={livro.ancora}
            style={{ "--i": indice } as CSSProperties}
          >
            <a
              href={`#${livro.ancora}`}
              className="lombada-servico flex items-center justify-center rounded-t-[0.215em] font-titulo text-[14em] leading-none whitespace-nowrap"
              style={
                {
                  width: `${livro.largura / 14}em`,
                  height: `${livro.altura / 14}em`,
                  backgroundColor: livro.cor,
                  color: livro.texto,
                } as CSSProperties
              }
            >
              <span className="[writing-mode:vertical-rl]">{livro.rotulo}</span>
            </a>
          </li>
        ))}
      </Revelar>
      <span
        aria-hidden="true"
        className="block h-3 w-full rounded-[2px] bg-[#d8d0c3] shadow-[0_14px_18px_-8px_#2a201b4d]"
      />
    </nav>
  );
}

export function AberturaServicos() {
  return (
    <Container
      as="header"
      className="flex flex-col items-center pt-9 text-center sm:pt-16 lg:pt-[88px]"
    >
      <Revelar efeito="texto">
        <Titulo as="h1" tamanho="destaque" className="max-w-[820px]">
          O que você veio fazer{" "}
          <span className="block">
            <Enfase>na Biblioteca?</Enfase>
          </span>
        </Titulo>
      </Revelar>
      <Revelar efeito="subir" className="mt-4 max-w-[640px] sm:mt-6 lg:max-w-[720px]">
        <Subtitulo>
          Cada livro desta estante abre um serviço: empréstimo, visitas, estudo
          em grupo, pesquisa no acervo raro, computadores e o espaço das
          crianças.
        </Subtitulo>
      </Revelar>
      <Estante />
    </Container>
  );
}
