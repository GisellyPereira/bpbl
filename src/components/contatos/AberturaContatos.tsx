import Image from "next/image";
import { Revelar } from "@/components/animacao";
import { Botao, Container, Enfase, Texto, Titulo } from "@/components/ui";

export function AberturaContatos() {
  return (
    <section aria-labelledby="titulo-contatos" className="overflow-x-clip pt-12 sm:pt-20 lg:pt-[104px]">
      <Container className="flex flex-col items-center text-center">
        <Revelar efeito="texto">
          <Titulo id="titulo-contatos" as="h1" tamanho="destaque">
            Fale com a{" "}
            <br />
            <Enfase>Biblioteca</Enfase>
          </Titulo>
        </Revelar>
        <Revelar efeito="subir" atraso={200} className="mt-4 sm:mt-6">
          <Texto tom="cinza" className="max-w-[330px] font-extralight">
            Renovação, visitas, eventos ou uma informação pública: cada assunto tem um canal, entre em contato.
          </Texto>
        </Revelar>
        <Revelar efeito="subir" atraso={300} className="mt-6 sm:mt-9">
          <Botao href="#como-chegar" variante="vinho">
            Como chegar
          </Botao>
        </Revelar>
        <Revelar efeito="escala" atraso={400} className="mt-2 w-full max-w-[600px] sm:-mt-1">
          <Image
            src="/imagens/contatos/fachada.webp"
            alt=""
            width={1774}
            height={887}
            sizes="(min-width: 640px) 600px, 92vw"
            className="h-auto w-full opacity-30"
            priority
          />
        </Revelar>
      </Container>
    </section>
  );
}
