"use client";

import { useCallback, useRef, type KeyboardEvent, type MouseEvent, type ReactNode, type RefObject } from "react";
import { cn } from "./cn";
import "./dialogo.css";

export function useDialogo() {
  const ref = useRef<HTMLDialogElement>(null);

  const abrir = useCallback(() => {
    ref.current?.showModal();
    window.dispatchEvent(new Event("rolagem:pausar"));
  }, []);

  const fechar = useCallback(() => ref.current?.close(), []);

  return { ref, abrir, fechar };
}

type DialogoProps = {
  ref: RefObject<HTMLDialogElement | null>;
  rotulo: string;
  children: ReactNode;
  onKeyDown?: (evento: KeyboardEvent<HTMLDialogElement>) => void;
  onClose?: () => void;
  className?: string;
};

export function Dialogo({ ref, rotulo, children, onKeyDown, onClose, className }: DialogoProps) {
  const fecharAoClicarFora = (evento: MouseEvent<HTMLDialogElement>) => {
    if (evento.target === evento.currentTarget) evento.currentTarget.close();
  };

  return (
    <dialog
      ref={ref}
      aria-label={rotulo}
      onClick={fecharAoClicarFora}
      onKeyDown={onKeyDown}
      onClose={() => {
        window.dispatchEvent(new Event("rolagem:retomar"));
        onClose?.();
      }}
      className={cn("dialogo", className)}
    >
      {children}
    </dialog>
  );
}

export function BotaoFecharDialogo({ onFechar, className }: { onFechar: () => void; className?: string }) {
  return (
    <button
      type="button"
      onClick={onFechar}
      className={cn(
        "flex items-center gap-1.5 rounded-full px-2.5 py-1 font-texto text-[0.9375rem] text-papel/85 transition-colors duration-300 hover:bg-white/10 hover:text-papel",
        className,
      )}
    >
      Fechar
      <span aria-hidden="true" className="text-xl leading-none">
        ×
      </span>
    </button>
  );
}
