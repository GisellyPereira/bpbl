import { Container } from "./Container";
import { Titulo } from "./Titulo";

export function EmConstrucao() {
  return (
    <Container className="flex min-h-[50svh] items-center justify-center py-20 text-center sm:py-28">
      <Titulo as="h1" tamanho="destaque">
        Fazendo essa página
      </Titulo>
    </Container>
  );
}
