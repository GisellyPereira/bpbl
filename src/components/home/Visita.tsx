import { Revelar } from "@/components/animacao";
import { Botao, Enfase, Texto, Titulo } from "@/components/ui";
import { BIBLIOTECA } from "@/conteudo/biblioteca";
import { MapaBiblioteca } from "./MapaBiblioteca";
import { StatusVisitacao } from "./StatusVisitacao";

export function Visita() {
  const { visitacao, endereco, contato } = BIBLIOTECA;

  return (
    <section aria-labelledby="titulo-visita" className="grid grid-cols-[minmax(0,1fr)] bg-papel lg:min-h-[590px] lg:grid-cols-[760fr_680fr]">
      <Revelar efeito="desfoque" className="relative isolate h-[320px] overflow-hidden sm:h-[420px] lg:h-auto">
        <MapaBiblioteca />
      </Revelar>

      <div className="flex min-w-0 flex-col justify-center gap-5 px-4 py-10 min-[360px]:px-6 sm:gap-6 sm:py-16 lg:py-24 lg:pr-[clamp(3rem,6vw,8rem)] lg:pl-[clamp(4.5rem,7vw,9rem)]">
        <Revelar efeito="texto">
          <Titulo id="titulo-visita">
            {visitacao.titulo}
            <br />
            <Enfase vinho>{visitacao.horario}</Enfase>
          </Titulo>
        </Revelar>
        <Revelar efeito="subir" atraso={400}>
          <StatusVisitacao />
        </Revelar>
        <Revelar efeito="subir" atraso={500}>
          <Texto tamanho="medio">{endereco.visitacao}</Texto>
          <Texto tamanho="medio">{visitacao.observacao}</Texto>
        </Revelar>
        <Revelar efeito="subir" atraso={600} className="flex flex-wrap gap-2.5">
          <Botao href={endereco.mapa} target="_blank" rel="noopener noreferrer">
            Como chegar
          </Botao>
          <Botao href={contato.whatsappLink} variante="contorno" target="_blank" rel="noopener noreferrer">
            WhatsApp {contato.whatsapp}
          </Botao>
        </Revelar>
      </div>
    </section>
  );
}
