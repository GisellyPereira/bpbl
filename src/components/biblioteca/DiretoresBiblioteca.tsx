import { Revelar } from "@/components/animacao";
import { AvisoSemDados, Container, Enfase, Texto, Titulo } from "@/components/ui";
import { listarDiretores } from "@/lib/diretores";
import { GradeDiretores } from "./GradeDiretores";

export async function DiretoresBiblioteca() {
  const diretores = await listarDiretores();
  return (
    <Container
      as="section"
      id="diretores"
      aria-labelledby="titulo-diretores"
      className="max-w-[1084px] scroll-mt-24 pt-16 pb-14 sm:pt-24 sm:pb-20 lg:pt-[106px]"
    >
      <div className="flex flex-col items-center text-center">
        <Revelar efeito="texto">
          <Titulo id="titulo-diretores" tamanho="bloco" className="max-w-[562px] font-medium">
            Ao longo dos anos, <Enfase>diferentes lideranças</Enfase>
          </Titulo>
        </Revelar>
        <Revelar efeito="subir" atraso={200} className="mt-4 sm:mt-6">
          <Texto tom="cinza" className="max-w-[462px] font-extralight">
            Conheça os diretores que fizeram parte da trajetória da Biblioteca Pública Benedito Leite e contribuíram
            para sua história ao longo dos anos
          </Texto>
        </Revelar>
      </div>
      {diretores.length ? (
        <GradeDiretores diretores={diretores} />
      ) : (
        <AvisoSemDados titulo="Diretores indisponíveis" className="mt-10 sm:mt-14">
          Não foi possível carregar a lista de diretores agora. Tente de novo em instantes.
        </AvisoSemDados>
      )}
    </Container>
  );
}
