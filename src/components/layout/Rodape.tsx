import Image from "next/image";
import type { ReactNode } from "react";
import { Revelar } from "@/components/animacao";
import { Fachada } from "@/components/fachada";
import { Container, LinkTexto, Rotulo, Texto, Titulo } from "@/components/ui";
import { BIBLIOTECA } from "@/conteudo/biblioteca";
import { NAVEGACAO_RODAPE } from "@/conteudo/navegacao";

function ColunaRodape({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2.5">
      <Rotulo as="h2" tracos="nenhum">
        {titulo}
      </Rotulo>
      <div className="font-texto text-[0.9375rem] leading-[1.7] text-tinta sm:text-base [overflow-wrap:anywhere]">{children}</div>
    </div>
  );
}

export function Rodape() {
  const { endereco, contato, funcionamento } = BIBLIOTECA;

  return (
    <footer className="bg-papel pt-8 sm:pt-[52px]">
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
            <LinkTexto href={contato.whatsappLink} className="hover:text-vinho">
              WhatsApp {contato.whatsapp}
            </LinkTexto>
          </p>
          <p>
            <LinkTexto href={`mailto:${contato.email}`} className="hover:text-vinho">
              {contato.email}
            </LinkTexto>
          </p>
          <p>
            <LinkTexto href="/contatos" className="hover:text-vinho">
              Visitas e informações
            </LinkTexto>
          </p>
        </ColunaRodape>

        <nav aria-label="Rodapé">
          <ColunaRodape titulo="Portal">
            <ul>
              {NAVEGACAO_RODAPE.map((item) => (
                <li key={item.href}>
                  <LinkTexto href={item.href} className="hover:text-vinho">
                    {item.rotulo}
                  </LinkTexto>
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
          <Texto tom="cinza" className="text-sm">
            © Todos os direitos reservados ao Governo do Maranhão.
          </Texto>
          <Texto className="text-sm">{BIBLIOTECA.orgao}</Texto>
        </div>
      </Container>

      <div className="mt-8 flex justify-center border-t border-[#dcd2c4] bg-areia px-6 py-4">
        <Image src="/imagens/logo-ati.svg" alt="ATI – Agência de Tecnologia da Informação" width={72} height={50} />
      </div>
    </footer>
  );
}
