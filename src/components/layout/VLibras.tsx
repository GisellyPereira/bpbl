"use client";

import Script from "next/script";

type WidgetVLibras = new (opcoes: {
  rootPath: string;
  avatar: "icaro" | "hosana" | "guga" | "random";
  position: "R" | "L";
}) => unknown;

declare global {
  interface Window {
    VLibras?: { Widget: WidgetVLibras };
  }
}

export function VLibras() {
  return (
    <Script
      src="https://vlibras.gov.br/app/vlibras-plugin.js"
      strategy="afterInteractive"
      onLoad={() => {
        if (!window.VLibras) return;
        new window.VLibras.Widget({
          rootPath: "https://vlibras.gov.br/app",
          avatar: "icaro",
          position: "R",
        });
      }}
    />
  );
}
