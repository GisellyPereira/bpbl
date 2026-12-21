import type { CSSProperties, ReactNode } from "react";
import { Revelar } from "@/components/animacao";
import {
  Botao,
  Container,
  Rotulo,
  Subtitulo,
  Texto,
  Titulo,
} from "@/components/ui";
import { SALA_DE_ESTUDO, TELECENTRO } from "@/conteudo/servicos";
import { CantoFloral, FloreioCentral } from "./Ornamentos";
import { semQuebrarHifen } from "./semQuebra";

type Encadernacao = {
  capa: string;
  paginas: string;
  moldura: string;
  lombada: [string, string, string];
};

const VERDE: Encadernacao = {
  capa: "#24473a",
  paginas: "#173027",
  moldura: "#33604f",
  lombada: ["#2c5545", "#132a21", "#3c6a58"],
};

const AZUL: Encadernacao = {
  capa: "#1e3350",
  paginas: "#121f33",
  moldura: "#2d4a70",
  lombada: ["#263f61", "#0f1b2c", "#3a5a85"],
};

function gradienteDaLombada([meio, sombra, brilho]: Encadernacao["lombada"]) {
  return `linear-gradient(90deg, rgb(0 0 0 / 0.28) 0 10%, ${meio} 10% 66.667%, ${sombra} 66.667% 80%, ${brilho} 80% 85%, transparent 85%)`;
}

type LivroDeServicoProps = {
  id: string;
  rotulo: string;
  encadernacao: Encadernacao;
  fita?: boolean;
  children: ReactNode;
};

function LivroDeServico({
  id,
  rotulo,
  encadernacao,
  fita,
  children,
}: LivroDeServicoProps) {
  return (
    <Revelar
      as="article"
      efeito="subir"
      id={id}
      aria-labelledby={`titulo-${id}`}
      className="relative min-w-0 scroll-mt-24 pt-6 pr-[18px] drop-shadow-[14px_26px_22px_#2a201b52]"
    >
      {fita && (
        <span
          aria-hidden="true"
          className="absolute right-[60px] -bottom-[34px] sm:right-[110px] h-14 w-[22px] bg-livro-amarelo"
        />
      )}
      <span
        aria-hidden="true"
        className="absolute top-[38px] right-0 bottom-1 w-[30px] rounded-r-[8px] shadow-[inset_3px_0_4px_#00000040]"
        style={{ backgroundColor: encadernacao.paginas }}
      />
      <div
        className="relative flex h-full overflow-hidden rounded-[4px_10px_10px_4px]"
        style={{ backgroundColor: encadernacao.capa }}
      >
        <span
          aria-hidden="true"
          className="w-[22px] shrink-0 shadow-[inset_-1px_0_0_#00000014] max-[300px]:w-4 sm:w-[30px]"
          style={{ backgroundImage: gradienteDaLombada(encadernacao.lombada) }}
        />
        <div className="flex min-w-0 flex-1 py-3 pr-3 pl-2 max-[300px]:pr-2 max-[300px]:pl-1.5 sm:py-[22px] sm:pr-[22px] sm:pl-[10px]">
          <div
            className="relative flex w-full min-w-0 flex-col border px-3 pt-12 max-[300px]:px-2 pb-12 min-[300px]:px-5 min-[400px]:px-7 sm:px-[54px] sm:pt-[58px] sm:pb-[56px]"
            style={
              {
                borderColor: encadernacao.moldura,
                color: encadernacao.moldura,
              } as CSSProperties
            }
          >
            <CantoFloral className="top-[3px] left-[6px] size-8 sm:size-11" />
            <CantoFloral className="top-[3px] right-[6px] size-8 -scale-x-100 sm:size-11" />
            <CantoFloral className="bottom-[3px] left-[6px] size-8 -scale-y-100 sm:size-11" />
            <CantoFloral className="right-[6px] bottom-[3px] size-8 rotate-180 sm:size-11" />
            <FloreioCentral className="top-2.5 left-1/2 h-[21px] w-[76px] -translate-x-1/2" />
            <FloreioCentral className="bottom-2.5 left-1/2 h-[21px] w-[76px] -translate-x-1/2 -scale-y-100" />

            <Rotulo tom="herdar" className="text-livro-amarelo">
              {rotulo}
            </Rotulo>
            {children}
          </div>
        </div>
      </div>
    </Revelar>
  );
}

export function LivrosDeServico() {
  return (
    <section
      aria-label="Sala de Estudo e Telecentro"
      className="pb-24 sm:pb-[144px]"
    >
      <Container className="grid gap-16 lg:max-w-[1440px] lg:grid-cols-2 lg:gap-[58px] lg:px-[72px]">
        <LivroDeServico
          id="sala-de-estudo"
          rotulo={SALA_DE_ESTUDO.rotulo}
          encadernacao={VERDE}
          fita
        >
          <Titulo
            id="titulo-sala-de-estudo"
            tamanho="subsecao"
            className="mt-3 text-white sm:mt-4"
          >
            Sala de Estudo{" "}
            <em className="text-livro-amarelo italic">
              em{" "}
              <br /> grupo
            </em>
          </Titulo>
          <Subtitulo
            tamanho="destaque"
            className="mt-3 max-w-[340px] text-white sm:mt-4"
          >
            {semQuebrarHifen(SALA_DE_ESTUDO.resumo)}
          </Subtitulo>
          <Texto tamanho="medio" className="mt-4 text-[#d8d0c3]">
            {SALA_DE_ESTUDO.texto}
          </Texto>
          <Botao
            href={SALA_DE_ESTUDO.acao.href}
            variante="amarelo"
            className="mt-7 self-start"
          >
            {SALA_DE_ESTUDO.acao.rotulo}
          </Botao>
        </LivroDeServico>

        <LivroDeServico
          id="telecentro"
          rotulo={TELECENTRO.rotulo}
          encadernacao={AZUL}
        >
          <Titulo
            id="titulo-telecentro"
            tamanho="subsecao"
            className="mt-3 text-white sm:mt-4"
          >
            Telecentro
          </Titulo>
          <Subtitulo tamanho="destaque" className="mt-3 text-white sm:mt-4">
            {TELECENTRO.resumo}
          </Subtitulo>
          <dl className="mt-5">
            {TELECENTRO.regras.map((regra) => (
              <div
                key={regra.termo}
                className="grid gap-1 border-t border-white/12 py-3 sm:grid-cols-[104px_1fr] sm:gap-[14px]"
              >
                <dt className="font-titulo text-base text-livro-amarelo italic sm:text-lg">
                  {regra.termo}
                </dt>
                <dd>
                  <Texto className="text-[#d8d0c3]">
                    {semQuebrarHifen(regra.descricao)}
                  </Texto>
                </dd>
              </div>
            ))}
          </dl>
        </LivroDeServico>
      </Container>
    </section>
  );
}
