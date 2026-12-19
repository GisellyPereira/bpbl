import { Revelar } from "@/components/animacao";
import { cn, Container, TextoRecolhivel } from "@/components/ui";
import type { BlocoTexto } from "@/conteudo/pagina-biblioteca";

type TextoColunasProps = {
  blocos: BlocoTexto[];
  className?: string;
};

export function TextoColunas({ blocos, className }: TextoColunasProps) {
  return (
    <Container className={cn("max-w-[1161px]", className)}>
      <TextoRecolhivel>
        <Revelar
          efeito="subir"
          className="font-texto text-base leading-[1.375] font-light text-tinta hyphens-auto min-[480px]:text-justify md:columns-2 md:gap-[49px] [&>*+*]:mt-[9px]"
        >
          {blocos.map((bloco, i) =>
            bloco.tipo === "intertitulo" ? (
              <h2
                key={i}
                className="font-titulo font-normal text-vinho break-after-avoid"
              >
                {bloco.texto}
              </h2>
            ) : (
              <p key={i} className="[overflow-wrap:break-word]">
                {bloco.texto}
              </p>
            ),
          )}
        </Revelar>
      </TextoRecolhivel>
    </Container>
  );
}
