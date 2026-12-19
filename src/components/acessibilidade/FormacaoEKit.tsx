import { Revelar } from "@/components/animacao";
import { Cartao, Container, ListaContada, ListaMarcada, Rotulo, Texto, Titulo } from "@/components/ui";
import { FORMACAO, KIT_COMUNIDADE } from "@/conteudo/acessibilidade";

export function FormacaoEKit() {
  return (
    <Container as="section" aria-label="Formação e kit de acessibilidade" className="max-w-[1248px] pt-14 sm:pt-16">
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,703fr)_minmax(0,479fr)] lg:gap-[18px]">
        <Revelar efeito="subir">
          <Cartao className="flex flex-col gap-4 p-6 sm:p-8">
            <Titulo as="h2" tamanho="card" animarPalavras={false}>
              Formação das equipes
            </Titulo>
            <ListaMarcada itens={FORMACAO.cursos} />
            <div className="mt-2 flex flex-col gap-3 border-t border-linha/70 pt-4">
              <Rotulo tracos="nenhum">Instituições participantes</Rotulo>
              <Texto>{FORMACAO.instituicoes}</Texto>
            </div>
          </Cartao>
        </Revelar>
        <Revelar efeito="subir" atraso={120}>
          <Cartao className="flex flex-col gap-5 p-6 sm:p-8">
            <Titulo as="h2" tamanho="card" animarPalavras={false}>
              Kit entregue à comunidade
            </Titulo>
            <ListaContada itens={KIT_COMUNIDADE} />
          </Cartao>
        </Revelar>
      </div>
    </Container>
  );
}
