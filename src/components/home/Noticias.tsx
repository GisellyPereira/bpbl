import { Revelar } from "@/components/animacao";
import { AvisoSemDados, Container, Enfase, LinkSeta, Titulo } from "@/components/ui";
import { ItemNoticia } from "@/components/noticias/ItemNoticia";
import { listarNoticias } from "@/lib/noticias";

export async function Noticias() {
  const { itens } = await listarNoticias(1, 3);

  return (
    <Container as="section" aria-labelledby="titulo-noticias" className="py-10 sm:py-20 lg:pt-[82px] lg:pb-[42px]">
      <Revelar efeito="texto">
        <Titulo id="titulo-noticias">
          <span className="font-medium">Programação</span> <Enfase vinho>e notícias</Enfase>
        </Titulo>
      </Revelar>

      {itens.length ? (
        <ul className="mt-6 sm:mt-11">
          {itens.map((noticia, i) => (
            <Revelar as="li" efeito="subir" atraso={i * 120} key={noticia.slug}>
              <ItemNoticia noticia={noticia} />
            </Revelar>
          ))}
        </ul>
      ) : (
        <AvisoSemDados titulo="Notícias indisponíveis" className="mt-6 sm:mt-11">
          Não foi possível carregar a programação e as notícias agora. Tente de novo em instantes.
        </AvisoSemDados>
      )}

      <Revelar efeito="subir" atraso={200} className="flex justify-end pt-[18px]">
        <LinkSeta href="/noticias" className="sm:text-[1.1875rem]">
          Todas as notícias
        </LinkSeta>
      </Revelar>
    </Container>
  );
}
