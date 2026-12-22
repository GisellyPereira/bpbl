import type { Metadata } from "next";
import { Crimson_Pro, Lora, Pinyon_Script } from "next/font/google";
import { AcessibilidadeFlutuante } from "@/components/layout/AcessibilidadeFlutuante";
import { Cabecalho } from "@/components/layout/Cabecalho";
import { SCRIPT_ACESSIBILIDADE } from "@/components/layout/preferencias";
import { RolagemSuave } from "@/components/layout/RolagemSuave";
import { Rodape } from "@/components/layout/Rodape";
import { VLibras } from "@/components/layout/VLibras";
import "./globals.css";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const crimson = Crimson_Pro({
  variable: "--font-crimson",
  subsets: ["latin"],
  weight: ["200", "300", "400"],
  style: ["normal", "italic"],
});

const pinyon = Pinyon_Script({
  variable: "--font-pinyon",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.BPBL_SITE_URL ?? "https://bpbl.ma.gov.br"),
  title: "Biblioteca Pública Benedito Leite",
  description:
    "Portal e Acervo Digital da Biblioteca Pública Benedito Leite — São Luís, MA. Livros, jornais desde 1821, obras raras e manuscritos.",
  openGraph: {
    siteName: "Biblioteca Pública Benedito Leite",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${lora.variable} ${crimson.variable} ${pinyon.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_ACESSIBILIDADE }} />
      </head>
      <body className="flex min-h-svh flex-col">
        <RolagemSuave />
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-tinta focus:px-4 focus:py-2 focus:text-creme"
        >
          Pular para o conteúdo
        </a>
        <Cabecalho />
        <main id="conteudo" className="flex-1">
          {children}
        </main>
        <Rodape />
        <AcessibilidadeFlutuante />
        <VLibras />
      </body>
    </html>
  );
}
