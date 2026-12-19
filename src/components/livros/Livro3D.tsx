"use client";

import { useEffect, useRef, type CSSProperties, type RefObject } from "react";
import { cn } from "@/components/ui";
import { CapaLivro, CORES_LIVRO, type CorLivro } from "./CapaLivro";
import "./livro3d.css";

type Livro3DProps = {
  cor: CorLivro;
  sombra?: string;
  repouso?: { rx: number; ry: number };
  inclinacao?: { x: number; y: number };
  espessura?: string;
  tamanhoSigla?: string;
  area?: RefObject<HTMLElement | null>;
  reagirAoToque?: boolean;
  className?: string;
  style?: CSSProperties;
};

const INCLINACAO_PADRAO = { x: 24, y: 32 };
const RIGIDEZ = 3;

type Estado = { elevacao: number; rx: number; ry: number };

const SEM_INCLINACAO = { rx: 0, ry: 0 };

function transformacao({ elevacao: e, rx, ry }: Estado) {
  return (
    `translate3d(${(-1.96 * e).toFixed(3)}cqw, ${(-3.59 * e).toFixed(3)}cqw, ${(13.05 * e).toFixed(3)}cqw) ` +
    `rotateX(${(-3 * e + rx).toFixed(3)}deg) rotateY(${(-6 * e + ry).toFixed(3)}deg)`
  );
}

export function Livro3D({
  cor,
  sombra,
  repouso = SEM_INCLINACAO,
  inclinacao = INCLINACAO_PADRAO,
  espessura,
  tamanhoSigla,
  area,
  reagirAoToque = true,
  className,
  style,
}: Livro3DProps) {
  const cena = useRef<HTMLDivElement>(null);
  const corpo = useRef<HTMLDivElement>(null);
  const { rx: repousoX, ry: repousoY } = repouso;
  const { x: inclinacaoX, y: inclinacaoY } = inclinacao;

  useEffect(() => {
    const superficie = area?.current ?? cena.current;
    if (!superficie) return;

    const descanso: Estado = { elevacao: 0, rx: repousoX, ry: repousoY };
    const atual: Estado = { ...descanso };
    let alvo: Estado = { ...descanso };
    let quadro = 0;
    let ultimoTempo = 0;
    const consulta = window.matchMedia("(prefers-reduced-motion: reduce)");

    const desenhar = (estado: Estado) => {
      corpo.current?.style.setProperty("transform", transformacao(estado));
      cena.current?.style.setProperty("--elevacao", estado.elevacao.toFixed(3));
    };

    const passo = (tempo: number) => {
      const dt = Math.min((tempo - (ultimoTempo || tempo)) / 1000, 0.05);
      ultimoTempo = tempo;
      const fator = 1 - Math.exp(-RIGIDEZ * dt);
      atual.elevacao += (alvo.elevacao - atual.elevacao) * fator;
      atual.rx += (alvo.rx - atual.rx) * fator;
      atual.ry += (alvo.ry - atual.ry) * fator;

      const parado =
        Math.abs(alvo.elevacao - atual.elevacao) < 0.001 &&
        Math.abs(alvo.rx - atual.rx) < 0.01 &&
        Math.abs(alvo.ry - atual.ry) < 0.01;
      if (parado) Object.assign(atual, alvo);
      desenhar(atual);
      quadro = parado ? 0 : requestAnimationFrame(passo);
    };

    const animar = () => {
      if (quadro) return;
      ultimoTempo = 0;
      quadro = requestAnimationFrame(passo);
    };

    const mirar = (evento: PointerEvent) => {
      if (consulta.matches) return;
      const caixa = superficie.getBoundingClientRect();
      const px = Math.min(Math.max((evento.clientX - caixa.left) / caixa.width, 0), 1) - 0.5;
      const py = Math.min(Math.max((evento.clientY - caixa.top) / caixa.height, 0), 1) - 0.5;
      alvo = { elevacao: 1, rx: -py * 2 * inclinacaoX, ry: px * 2 * inclinacaoY };
      animar();
    };

    const soltar = () => {
      alvo = { ...descanso };
      animar();
    };

    const aoEntrar = (evento: PointerEvent) => evento.pointerType !== "touch" && mirar(evento);
    const aoMover = (evento: PointerEvent) =>
      (evento.pointerType !== "touch" || (reagirAoToque && evento.buttons)) && mirar(evento);
    const aoTocar = (evento: PointerEvent) => reagirAoToque && evento.pointerType === "touch" && mirar(evento);
    const aoTirarODedo = (evento: PointerEvent) => evento.pointerType === "touch" && soltar();

    superficie.addEventListener("pointerenter", aoEntrar);
    superficie.addEventListener("pointermove", aoMover);
    superficie.addEventListener("pointerdown", aoTocar);
    superficie.addEventListener("pointerup", aoTirarODedo);
    superficie.addEventListener("pointercancel", soltar);
    superficie.addEventListener("pointerleave", soltar);

    return () => {
      cancelAnimationFrame(quadro);
      superficie.removeEventListener("pointerenter", aoEntrar);
      superficie.removeEventListener("pointermove", aoMover);
      superficie.removeEventListener("pointerdown", aoTocar);
      superficie.removeEventListener("pointerup", aoTirarODedo);
      superficie.removeEventListener("pointercancel", soltar);
      superficie.removeEventListener("pointerleave", soltar);
    };
  }, [area, reagirAoToque, repousoX, repousoY, inclinacaoX, inclinacaoY]);

  const c = CORES_LIVRO[cor];

  return (
    <div
      ref={cena}
      aria-hidden="true"
      data-capa={cor}
      className={cn("livro3d", className)}
      style={
        {
          "--capa": c.capa,
          "--lombada": c.lombada,
          "--sombra-livro": sombra,
          "--esp": espessura,
          ...style,
        } as CSSProperties
      }
    >
      <div className="livro3d-palco">
        <div ref={corpo} className="livro3d-corpo" style={{ transform: transformacao({ elevacao: 0, ...repouso }) }}>
          <span className="livro3d-contracapa" />
          <span className="livro3d-face livro3d-lombada" />
          <span className="livro3d-face livro3d-folhas livro3d-folhas-lado" />
          <span className="livro3d-face livro3d-folhas livro3d-folhas-topo" />
          <span className="livro3d-face livro3d-folhas livro3d-folhas-base" />
          <CapaLivro cor={cor} tamanhoSigla={tamanhoSigla} className="livro3d-capa" />
        </div>
      </div>
    </div>
  );
}
