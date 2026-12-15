import { AcervoDigital, AcervoHistorico, Andares, Galeria, Hero, Noticias, Visita } from "@/components/home";
import "@/components/home/home.css";

export default function Home() {
  return (
    <>
      <Hero />
      <AcervoDigital />
      <AcervoHistorico />
      <Andares />
      <Visita />
      <Noticias />
      <Galeria />
    </>
  );
}
