import { contarObras } from "@/lib/acervo";

const ANO_DO_JORNAL_MAIS_ANTIGO = 1821;

function Numero({ valor, rotulo, prefixo }: { valor: string; rotulo: string; prefixo?: string }) {
  return (
    <div className="flex flex-1 flex-col items-center gap-1 py-3 sm:flex-none sm:flex-row sm:items-baseline sm:gap-2.5 sm:py-0">
      <p className="font-titulo text-[26px] leading-none text-[#2a211c] sm:text-[30px]">
        {prefixo && <span className="font-texto font-extralight italic">{prefixo} </span>}
        {valor}
      </p>
      <p className="font-titulo text-[15px] leading-none text-marrom sm:text-[17px]">{rotulo}</p>
    </div>
  );
}

export async function NumerosAcervo() {
  const total = await contarObras();

  return (
    <div className="flex items-stretch justify-center divide-x divide-linha border-y border-linha sm:gap-12 sm:divide-x-0 sm:border-y-0">
      <Numero valor={String(ANO_DO_JORNAL_MAIS_ANTIGO)} rotulo="jornal mais antigo" />
      {total > 0 && <Numero valor={total.toLocaleString("pt-BR")} rotulo="obras em PDF" />}
    </div>
  );
}
