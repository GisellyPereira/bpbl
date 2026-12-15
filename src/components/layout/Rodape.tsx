import Link from "next/link";
import type { ReactNode } from "react";
import { Revelar } from "@/components/animacao";
import { Fachada } from "@/components/fachada";
import { Container, Rotulo, Texto, Titulo } from "@/components/ui";
import { BIBLIOTECA } from "@/conteudo/biblioteca";
import { LINKS_INSTITUCIONAIS, NAVEGACAO_RODAPE } from "@/conteudo/navegacao";

function ColunaRodape({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2.5">
      <Rotulo as="h2" tracos="nenhum">
        {titulo}
      </Rotulo>
      <div className="font-texto text-[15px] leading-[1.7] text-tinta sm:text-base [overflow-wrap:anywhere]">{children}</div>
    </div>
  );
}

const estiloLink =
  "underline decoration-transparent underline-offset-4 transition-[color,text-decoration-color] duration-300 hover:text-vinho hover:decoration-current";

export function Rodape() {
  const { endereco, contato, funcionamento } = BIBLIOTECA;

  return (
    <footer className="bg-papel pt-8 pb-8 sm:pt-[52px]">
      <Revelar efeito="desfoque" className="mx-auto w-[min(487px,100%)] px-6 sm:px-0">
        <div className="opacity-50">
          <Fachada animada={false} etiquetas={false} legenda={false} />
        </div>
      </Revelar>

      <Container className="mt-8 sm:mt-14">
        <Revelar efeito="subir" className="grid gap-7 sm:gap-10 md:grid-cols-2 lg:grid-cols-[minmax(0,460px)_auto_auto_auto] lg:justify-between">
        <address className="flex flex-col gap-3 not-italic">
          <Titulo as="p" tamanho="card" animarPalavras={false}>
            {endereco.titulo}
          </Titulo>
          <Texto>{endereco.descricao}</Texto>
        </address>

        <ColunaRodape titulo="Quando">
          {funcionamento.map((linha) => (
            <p key={linha}>{linha}</p>
          ))}
        </ColunaRodape>

        <ColunaRodape titulo="Fale com a gente">
          <p>
            <a href={contato.whatsappLink} className={estiloLink}>
              WhatsApp {contato.whatsapp}
            </a>
          </p>
          <p>
            <a href={`mailto:${contato.email}`} className={estiloLink}>
              {contato.email}
            </a>
          </p>
          <p>
            <Link href="/visitacao" className={estiloLink}>
              Visitas e informações
            </Link>
          </p>
        </ColunaRodape>

        <nav aria-label="Rodapé">
          <ColunaRodape titulo="Portal">
            <ul>
              {NAVEGACAO_RODAPE.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={estiloLink}>
                    {item.rotulo}
                  </Link>
                </li>
              ))}
            </ul>
          </ColunaRodape>
        </nav>
        </Revelar>
      </Container>

      <Container className="mt-8 sm:mt-10">
        <div className="flex flex-col gap-3 border-t border-linha pt-5 text-sm md:flex-row md:items-center md:justify-between">
          <p className="font-titulo font-semibold tracking-[0.08em] text-vinho">{BIBLIOTECA.sigla}</p>
          <Texto className="text-sm">{BIBLIOTECA.orgao}</Texto>
          <ul className="flex flex-wrap gap-x-1 font-texto text-vinho">
            {LINKS_INSTITUCIONAIS.map((item, i) => (
              <li key={item.href}>
                {i > 0 && <span aria-hidden="true">· </span>}
                <a href={item.href} className="underline decoration-transparent underline-offset-4 transition-[text-decoration-color] duration-300 hover:decoration-current">
                  {item.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
