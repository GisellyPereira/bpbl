import Link from "next/link";
import type { ReactNode } from "react";
import { Enfase } from "./Titulo";

const MARCACAO =
  /(\*\*[^*\n]+\*\*|\*[^*\n]+\*|\[[^\]]+\]\([^)\s]+\)|https?:\/\/[^\s<>"]*[^\s<>".,;:!?)\]]|[\w.+-]+@[\w-]+(?:\.[\w-]+)+|\n)/g;
const LINK = /^\[([^\]]+)\]\(([^)\s]+)\)$/;
const URL_SOLTA = /^https?:\/\//;
const EMAIL = /^[\w.+-]+@[\w-]+(?:\.[\w-]+)+$/;

const estiloLink =
  "text-vinho underline decoration-1 underline-offset-[3px] [overflow-wrap:anywhere] transition-[text-decoration-color] duration-300 hover:decoration-transparent";

function linkExterno(chave: number, href: string, rotulo: string) {
  return (
    <a key={chave} href={href} target="_blank" rel="noopener noreferrer" className={estiloLink}>
      {rotulo}
    </a>
  );
}

export function renderizarMarcacao(texto: string): ReactNode[] {
  return texto.split(MARCACAO).map((parte, i) => {
    if (parte === "\n") return <br key={i} />;
    if (parte.startsWith("**") && parte.endsWith("**") && parte.length > 4) {
      return (
        <strong key={i} className="font-semibold">
          {parte.slice(2, -2)}
        </strong>
      );
    }
    if (parte.startsWith("*") && parte.endsWith("*") && parte.length > 2) {
      return <Enfase key={i}>{parte.slice(1, -1)}</Enfase>;
    }
    const link = parte.match(LINK);
    if (link) {
      const [, rotulo, href] = link;
      if (href.startsWith("/")) {
        return (
          <Link key={i} href={href} className={estiloLink}>
            {rotulo}
          </Link>
        );
      }
      if (URL_SOLTA.test(href)) return linkExterno(i, href, rotulo);
      if (href.startsWith("mailto:")) return linkExterno(i, href, rotulo);
      return rotulo;
    }
    if (URL_SOLTA.test(parte)) return linkExterno(i, parte, parte);
    if (EMAIL.test(parte)) {
      return (
        <a key={i} href={`mailto:${parte}`} className={estiloLink}>
          {parte}
        </a>
      );
    }
    return parte;
  });
}

export function TextoRico({ children }: { children: string }) {
  return <>{renderizarMarcacao(children)}</>;
}
