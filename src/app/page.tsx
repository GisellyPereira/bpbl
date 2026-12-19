import { AcervoDigital, AcervoHistorico, Andares, Colecoes, Galeria, Hero, Noticias, Visita } from "@/components/home";
import "@/components/home/home.css";

export default function Home() {
  return (
    <>
      <Hero />
      <AcervoDigital />
      <Colecoes />
      <Andares />
      <AcervoHistorico />
      <Visita />
      <Noticias />
      <Galeria />
    </>
  );
}
