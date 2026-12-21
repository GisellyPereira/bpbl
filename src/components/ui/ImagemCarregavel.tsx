"use client";

import Image, { type ImageProps } from "next/image";
import { useCallback, useState } from "react";
import { cn } from "./cn";
import { Skeleton } from "./Skeleton";

type ImagemCarregavelProps = Omit<ImageProps, "onLoad" | "onError"> & {
  classeMoldura?: string;
  escurecer?: boolean;
};

type Estado = "carregando" | "pronta" | "erro";

export function ImagemCarregavel({ classeMoldura, className, alt, escurecer = false, ...props }: ImagemCarregavelProps) {
  const [estado, setEstado] = useState<Estado>("carregando");

  const verificar = useCallback((imagem: HTMLImageElement | null) => {
    if (imagem?.complete) setEstado(imagem.naturalWidth > 0 ? "pronta" : "erro");
  }, []);

  return (
    <span className={cn("relative block overflow-hidden", classeMoldura)} aria-busy={estado === "carregando"}>
      {estado === "erro" ? (
        <span aria-hidden="true" className="absolute inset-0 bg-esqueleto" />
      ) : (
        <Skeleton
          className={cn("absolute inset-0 transition-opacity duration-500 ease-out", estado === "pronta" && "opacity-0")}
        />
      )}
      <Image
        {...props}
        alt={alt}
        ref={verificar}
        onLoad={() => setEstado("pronta")}
        onError={() => setEstado("erro")}
        className={cn(
          "relative transition-opacity duration-700 ease-out",
          estado === "pronta" ? "opacity-100" : "opacity-0",
          className,
        )}
      />
      {escurecer && (
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 bg-[#2a201b80] transition-opacity duration-700 ease-out",
            estado === "pronta" ? "opacity-100" : "opacity-0",
          )}
        />
      )}
    </span>
  );
}
