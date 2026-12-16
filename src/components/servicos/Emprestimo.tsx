import { Revelar } from "@/components/animacao";
import { Botao, cn, Container, Enfase, Texto } from "@/components/ui";
import { EMPRESTIMO } from "@/conteudo/servicos";
import { CabecalhoSecao } from "./CabecalhoSecao";
import { CantoSimples, CantoVoluta, Losango } from "./Ornamentos";

const cabecalhos = ["Livros", "Prazo", "Renovações"];

const celula = "border-[#e2d9ca] text-center font-normal";
const rotuloCelula =
  "block text-[8em] leading-none tracking-[0.22em] text-[#7d746f] uppercase";

function CartaoDeEmprestimo() {
  const { livros, prazo, renovacoes } = EMPRESTIMO.cartao;
  return (
    <div className="cartao-emprestimo mx-auto w-[276em] bg-[#fdfbf6] px-[18em] pt-[16em] pb-[72em] font-texto drop-shadow-[0_8px_9px_#2a201b24]">
      <p className="text-center">
        <span className="text-[9em] leading-none tracking-[0.22em] text-vinho uppercase">
          Cartão de empréstimo
        </span>
      </p>
      <table className="mt-[10em] w-full table-fixed border-collapse">
        <colgroup>
          <col className="w-[23%]" />
          <col className="w-[35%]" />
          <col />
        </colgroup>
        <thead>
          <tr>
            {cabecalhos.map((cabecalho, indice) => (
              <th
                key={cabecalho}
                scope="col"
                className={cn(
                  celula,
                  indice === 0
                    ? "border-b-2 border-b-vinho pt-[1em] pb-[5em]"
                    : "border-b border-l pt-[3em] pb-[3em]",
                )}
              >
                <span className={rotuloCelula}>{cabecalho}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className="font-titulo text-tinta">
            {[livros, prazo, renovacoes].map((valor, indice) => (
              <td
                key={indice}
                className={cn(
                  celula,
                  "border-b py-[6em]",
                  indice > 0 && "border-l",
                )}
              >
                <span
                  className={cn(
                    "block text-[20em] leading-[1.2] whitespace-nowrap",
                    indice === 1 && "italic",
                  )}
                >
                  {valor}
                </span>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function BolsoDeEmprestimo() {
  return (
    <Revelar
      efeito="subir"
      className="relative mx-auto w-full max-w-[496px] border border-[#c9b791] px-3 pt-10 pb-10 text-[#b9a684] min-[400px]:px-6 sm:px-[37px] sm:pb-[41px]"
    >
      <CantoVoluta className="top-1 left-1 size-[22px] sm:size-[26px]" />
      <CantoVoluta className="top-1 right-1 size-[22px] -scale-x-100 sm:size-[26px]" />
      <CantoVoluta className="bottom-1 left-1 size-[22px] -scale-y-100 sm:size-[26px]" />
      <CantoVoluta className="right-1 bottom-1 size-[22px] rotate-180 sm:size-[26px]" />
      <Losango className="top-2 left-1/2 h-3 w-[84px] -translate-x-1/2" />

      <p className="text-center font-titulo text-[clamp(1.0625rem,5vw,1.3125rem)] leading-[1.3] text-[#65574e] italic">
        Biblioteca Pública
        <br />
        Benedito Leite
      </p>

      <div className="mt-5 [container-type:inline-size] sm:mt-[22px]">
        <div className="text-[length:min(1px,calc(100cqw/300))]">
          <CartaoDeEmprestimo />
          <div className="relative -mt-[72em] bg-[#f6f1e7] p-2 drop-shadow-[0_-6px_7px_#2a201b14] sm:p-2.5">
            <div className="relative flex flex-col items-center gap-1.5 border border-[#ddcfb4] px-4 pt-8 pb-7 text-center text-[#c2a663] sm:px-[25px] sm:pt-[41px] sm:pb-[37px]">
              <CantoSimples className="top-1 left-1 size-[18px]" />
              <CantoSimples className="right-1 bottom-1 size-[18px] rotate-180" />
              <p className="font-titulo text-[clamp(1.125rem,5.6vw,1.5rem)] leading-tight text-tinta">
                Bolso de <em className="italic">empréstimo</em>
              </p>
              <p className="max-w-[260px] font-texto text-[13px] leading-snug text-balance text-[#65574e] sm:max-w-none sm:text-sm">
                Devolva o livro nas mesmas condições em que saiu
              </p>
            </div>
          </div>
        </div>
      </div>
    </Revelar>
  );
}

export function Emprestimo() {
  return (
    <section
      id="emprestimo"
      aria-labelledby="titulo-emprestimo"
      className="scroll-mt-24 py-16 sm:py-20 lg:py-[70px]"
    >
      <Container className="grid items-center gap-12 lg:grid-cols-[540fr_496fr] lg:gap-[22px] xl:pr-[86px] xl:pl-[104px]">
        <div className="max-w-[540px]">
          <CabecalhoSecao
            id="titulo-emprestimo"
            rotulo={EMPRESTIMO.rotulo}
            centralizado={false}
          >
            Até três livros,{" "}
            <span className="block">
              <Enfase>por oito dias</Enfase>
            </span>
          </CabecalhoSecao>
          <Revelar efeito="subir" className="mt-4">
            <Texto>{EMPRESTIMO.texto}</Texto>
          </Revelar>
          <Revelar efeito="subir" className="mt-6 flex flex-wrap gap-3">
            <Botao
              href={EMPRESTIMO.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              variante="escuro"
            >
              Renovar pelo WhatsApp
            </Botao>
            <Botao href={EMPRESTIMO.email} variante="contorno">
              Renovar por e-mail
            </Botao>
          </Revelar>
        </div>
        <BolsoDeEmprestimo />
      </Container>
    </section>
  );
}
