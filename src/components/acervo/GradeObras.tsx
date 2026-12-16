import { Revelar } from "@/components/animacao";
import { Skeleton } from "@/components/ui";
import type { Obra } from "@/lib/acervo";
import { CartaoObra } from "./CartaoObra";
import { coresSemRepetir } from "./cores";

const grade =
  "mx-auto grid max-w-[994px] grid-cols-2 gap-x-[18px] gap-y-10 sm:grid-cols-3 sm:gap-x-[21px] sm:gap-y-14 md:grid-cols-4 lg:grid-cols-5 lg:gap-y-[72px]";

export function GradeObras({ obras }: { obras: Obra[] }) {
  const cores = coresSemRepetir(obras.map((obra) => obra.id));

  return (
    <ul className={grade}>
      {obras.map((obra, indice) => (
        <Revelar as="li" efeito="subir" imediato key={obra.id}>
          <CartaoObra obra={obra} cor={cores[indice]} />
        </Revelar>
      ))}
    </ul>
  );
}

export function EsqueletoGrade({ quantidade = 10 }: { quantidade?: number }) {
  return (
    <ul aria-hidden="true" className={grade}>
      {Array.from({ length: quantidade }, (_, indice) => (
        <li key={indice} className="flex flex-col">
          <Skeleton className="aspect-[306.485/499] w-full rounded-[2px]" />
          <Skeleton className="mt-4 h-3 w-10" />
          <Skeleton className="mt-3 h-6 w-[90%]" />
          <Skeleton className="mt-2 h-6 w-[60%]" />
        </li>
      ))}
    </ul>
  );
}
