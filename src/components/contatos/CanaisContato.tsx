import { Revelar } from "@/components/animacao";
import {
  Cartao,
  Container,
  Enfase,
  LinkTexto,
  ListaMarcada,
  Rotulo,
  Texto,
  Titulo,
} from "@/components/ui";
import { CANAIS } from "@/conteudo/contatos";

export function CanaisContato() {
  return (
    <section id="canais" aria-labelledby="titulo-canais" className="scroll-mt-16 pt-20 sm:pt-28 lg:pt-[128px]">
      <Container className="max-w-[1088px]">
        <div className="flex flex-col items-center text-center">
          <Revelar efeito="texto">
            <Titulo id="titulo-canais" tamanho="secao" className="font-medium">
              Para cada assunto,{" "}
              <br />
              <Enfase>um canal</Enfase>
            </Titulo>
          </Revelar>
          <Revelar efeito="subir" atraso={200} className="mt-4">
            <Texto tom="cinza" className="max-w-[240px] font-extralight">
              Um canal para cada necessidade, um espaço para acolher você
            </Texto>
          </Revelar>
        </div>

        <ul className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {CANAIS.map((canal, indice) => (
            <Revelar as="li" efeito="subir" atraso={(indice % 3) * 90} key={canal.titulo} className="flex">
              <Cartao className="flex w-full flex-col gap-3">
                <Rotulo tracos="nenhum" className="text-[0.625rem] sm:text-[0.6875rem]">
                  {canal.rotulo}
                </Rotulo>
                <Titulo as="h3" tamanho="card" animarPalavras={false} className="text-[clamp(1.125rem,1.8vw,1.375rem)] italic">
                  {canal.titulo}
                </Titulo>
                {canal.texto && (
                  <Texto tom="cinza" className="text-sm leading-[1.65] sm:text-sm">
                    {canal.texto}
                  </Texto>
                )}
                {canal.itens && <ListaMarcada itens={canal.itens} className="gap-1.5 [&_li]:text-sm" />}
                <LinkTexto
                  href={canal.contato.href}
                  sublinhado="sempre"
                  className="text-sm [overflow-wrap:anywhere]"
                >
                  {canal.contato.rotulo}
                </LinkTexto>
              </Cartao>
            </Revelar>
          ))}
        </ul>
      </Container>
    </section>
  );
}
