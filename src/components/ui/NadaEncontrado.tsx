import type { ReactNode } from "react";

type NadaEncontradoProps = {
  titulo: string;
  children: ReactNode;
  ilustracao?: ReactNode;
  nivel?: "h1" | "h2";
};

export function NadaEncontrado({ titulo, children, ilustracao, nivel: Nivel = "h2" }: NadaEncontradoProps) {
  return (
    <div className="mx-auto flex max-w-[396px] flex-col items-center text-center">
      {ilustracao}
      <Nivel className="mt-5 font-titulo text-[clamp(1.875rem,4.2vw,3.75rem)] leading-[0.87] font-medium text-tinta sm:mt-6">
        {titulo}
      </Nivel>
      <p className="mt-4 max-w-[300px] font-texto text-[0.9375rem] leading-[1.35] font-extralight text-[#7d746f] sm:mt-5 sm:max-w-[243px] sm:text-[0.9125rem] sm:leading-[0.94]">
        {children}
      </p>
    </div>
  );
}
