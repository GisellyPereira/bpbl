import { Revelar } from "@/components/animacao";
import { Container, Rotulo, Texto, Titulo } from "@/components/ui";
import { DADOS_DE_CONTATO } from "@/conteudo/contatos";

export function FaixaDados() {
  return (
    <section aria-label="Endereço, horário e como chegar" className="bg-areia py-12 sm:py-16 lg:py-[72px]">
      <Container className="max-w-[1088px]">
        <ul className="grid gap-9 sm:gap-10 md:grid-cols-3 md:gap-8 lg:gap-14">
          {DADOS_DE_CONTATO.map((dado, indice) => (
            <Revelar as="li" efeito="subir" atraso={indice * 100} key={dado.rotulo} className="flex flex-col gap-2">
              <Rotulo tracos="nenhum">{dado.rotulo}</Rotulo>
              <Titulo as="p" tamanho="card" animarPalavras={false} className="whitespace-pre-line italic">
                {dado.titulo}
              </Titulo>
              <Texto tom="cinza" className="max-w-[260px] text-sm font-extralight sm:text-sm">
                {dado.texto}
              </Texto>
            </Revelar>
          ))}
        </ul>
      </Container>
    </section>
  );
}
