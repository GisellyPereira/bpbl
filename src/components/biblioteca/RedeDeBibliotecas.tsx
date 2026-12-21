import { Revelar } from "@/components/animacao";
import { PreviaPdf } from "@/components/leitor";
import { Botao, Container, Enfase, Texto, Titulo } from "@/components/ui";
import { REDE_DE_BIBLIOTECAS } from "@/conteudo/pagina-biblioteca";

export function RedeDeBibliotecas() {
  const links = REDE_DE_BIBLIOTECAS.links.filter((link) => link.documento.arquivo);

  return (
    <Container
      as="section"
      aria-labelledby="titulo-rede"
      className="flex max-w-[894px] flex-col items-center pt-20 text-center sm:pt-28 lg:pt-[140px]"
    >
      <Revelar efeito="texto">
        <Titulo id="titulo-rede" tamanho="bloco" className="font-medium">
          Uma rede que fortalece{" "}
          <br />
          <Enfase>as bibliotecas do Maranhão</Enfase>
        </Titulo>
      </Revelar>
      <Revelar efeito="subir" atraso={200} className="mt-5 sm:mt-7">
        <Texto tamanho="medio" tom="cinza" className="max-w-[777px]">
          {REDE_DE_BIBLIOTECAS.texto}
        </Texto>
      </Revelar>
      {links.length > 0 && (
        <Revelar as="ul" efeito="subir" atraso={350} className="mt-7 flex flex-wrap justify-center gap-3 sm:mt-9 sm:gap-4">
          {links.map((link) => (
            <li key={link.rotulo}>
              <PreviaPdf pdf={link.documento.arquivo} titulo={link.documento.titulo}>
                <Botao href={link.documento.arquivo} variante="vinho" versalete>
                  {link.rotulo}
                </Botao>
              </PreviaPdf>
            </li>
          ))}
        </Revelar>
      )}
    </Container>
  );
}
