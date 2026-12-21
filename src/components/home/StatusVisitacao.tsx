"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Subtitulo } from "@/components/ui";
import { BIBLIOTECA } from "@/conteudo/biblioteca";

const DIAS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];

function agoraEmSaoLuis() {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Fortaleza",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const valor = (tipo: string) => partes.find((parte) => parte.type === tipo)?.value ?? "";
  const dia = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(valor("weekday"));
  return { dia, hora: Number(valor("hour")) + Number(valor("minute")) / 60 };
}

function horaLegivel(hora: number) {
  const minutos = Math.round((hora % 1) * 60);
  return minutos ? `${Math.floor(hora)}h${String(minutos).padStart(2, "0")}` : `${hora}h`;
}

function situacao() {
  const { dias, abre, fecha } = BIBLIOTECA.visitacao;
  const { dia, hora } = agoraEmSaoLuis();
  const diasVisita: readonly number[] = dias;

  if (diasVisita.includes(dia) && hora >= abre && hora < fecha) {
    return { aberta: true, texto: `Aberta agora, até as ${horaLegivel(fecha)}.` };
  }

  const hojeAinda = diasVisita.includes(dia) && hora < abre;
  const proximo = hojeAinda ? dia : diasVisita.find((d) => d > dia) ?? diasVisita[0];
  const quando = hojeAinda ? "hoje" : DIAS[proximo];
  return { aberta: false, texto: `Fechada agora. Abre ${quando} às ${horaLegivel(abre)}.` };
}

export function StatusVisitacao() {
  const [estado, setEstado] = useState<ReturnType<typeof situacao> | null>(null);

  useEffect(() => {
    const atualizar = () => setEstado(situacao());
    atualizar();
    const intervalo = setInterval(atualizar, 60_000);
    return () => clearInterval(intervalo);
  }, []);

  return (
    <Subtitulo className="flex min-h-[29px] items-center gap-2.5" aria-live="polite">
      {estado && (
        <>
          {estado.aberta ? (
            <Image src="/icones/status-aberto.svg" alt="" width={9} height={9} />
          ) : (
            <span aria-hidden="true" className="size-[9px] rounded-full bg-cinza" />
          )}
          {estado.texto}
        </>
      )}
    </Subtitulo>
  );
}
