import { Revelar } from "@/components/animacao";
import { PreviaPdf } from "@/components/leitor";
import { Botao, Container, Enfase, Texto, Titulo } from "@/components/ui";
import { DOCUMENTOS } from "@/conteudo/documentos";

export function Colecoes() {
  return (
    <Container
      as="section"
      aria-labelledby="titulo-colecoes"
      className="grid max-w-[1088px] gap-5 pt-20 sm:gap-7 sm:pt-28 lg:grid-cols-[354px_minmax(0,612px)] lg:justify-between lg:gap-10 lg:pt-[150px] pb-16 sm:pb-24 lg:pb-[150px]"
    >
      <Revelar efeito="texto">
        <Titulo id="titulo-colecoes" tamanho="bloco" className="font-medium">
          Preservar o conhecimento, <Enfase>construir novas coleções</Enfase>
        </Titulo>
      </Revelar>
      <div className="flex flex-col items-start gap-6">
        <Revelar efeito="subir" atraso={200}>
          <Texto tamanho="medio" tom="cinza">
            A Política de Formação e Desenvolvimento de Coleções estabelece as
            diretrizes e os critérios para a seleção, aquisição, organização,
            avaliação e preservação dos materiais que compõem o acervo da
            Biblioteca Pública Benedito Leite. Um conjunto de orientações que
            busca garantir uma coleção diversificada, equilibrada e alinhada às
            necessidades informacionais, educativas e culturais da comunidade.
          </Texto>
        </Revelar>
        {DOCUMENTOS.formacaoDeColecoes.arquivo && (
          <Revelar efeito="subir" atraso={350}>
            <PreviaPdf pdf={DOCUMENTOS.formacaoDeColecoes.arquivo} titulo={DOCUMENTOS.formacaoDeColecoes.titulo}>
              <Botao href={DOCUMENTOS.formacaoDeColecoes.arquivo} variante="amarelo" versalete>
                Formação e desenvolvimento de coleções
              </Botao>
            </PreviaPdf>
          </Revelar>
        )}
      </div>
    </Container>
  );
}
