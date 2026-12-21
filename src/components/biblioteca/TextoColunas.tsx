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
                className="pt-1 font-titulo text-[1.125rem] leading-[1.3] font-normal text-vinho break-after-avoid"
              >
                {bloco.texto}
              </h2>
            ) : (
              <p
                key={i}
                className={cn("[overflow-wrap:break-word]", bloco.novaColuna && "md:break-before-column")}
              >
                {bloco.texto}
              </p>
            ),
          )}
        </Revelar>
      </TextoRecolhivel>
    </Container>
  );
}
