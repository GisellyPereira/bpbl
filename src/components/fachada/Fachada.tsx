import type { CSSProperties, ReactNode } from "react";
import { Etiquetas, EtiquetasAcessiveis } from "./Etiquetas";
import { FACHADA_SVG } from "./fachada-svg";
import "./fachada.css";

const LEGENDA_PADRAO =
  "Ilustração da fachada principal, desenhada a partir de fotografias do prédio. O texto da Biblioteca descreve um edifício neoclássico “de grandes proporções”, com escadaria de acesso, cúpula central, alas semicirculares e janelas encimadas por frontões.";

export type FachadaProps = {
  animada?: boolean;
  etiquetas?: boolean;
  legenda?: ReactNode | false;
  atrasoInicial?: number;
  className?: string;
};

export function Fachada({
  animada = true,
  etiquetas = true,
  legenda = LEGENDA_PADRAO,
  atrasoInicial = 0,
  className = "",
}: FachadaProps) {
  const classes = [
    "@container w-full",
    etiquetas ? "min-[620px]:pt-6" : "fachada-sem-etiquetas",
    className,
  ].join(" ");

  return (
    <figure className={classes} style={{ "--inicio": `${atrasoInicial}ms` } as CSSProperties}>
      <div className={`relative w-full ${animada ? "fachada-animada" : ""}`}>
        <div dangerouslySetInnerHTML={{ __html: FACHADA_SVG }} />
        {etiquetas && <Etiquetas />}
      </div>

      {etiquetas && <EtiquetasAcessiveis />}

      {legenda && (
        <figcaption className="sr-only max-w-[34rem] font-legenda text-[0.8rem] italic leading-relaxed text-tinta/75 min-[620px]:not-sr-only min-[620px]:mt-10">
          {legenda}
        </figcaption>
      )}
    </figure>
  );
}
