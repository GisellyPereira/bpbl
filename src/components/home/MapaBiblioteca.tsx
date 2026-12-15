"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useRef } from "react";
import { BIBLIOTECA } from "@/conteudo/biblioteca";

const TONS = [
  [100, 55, 25],
  [110, 62, 30],
  [122, 74, 40],
  [135, 88, 52],
  [150, 105, 70],
  [170, 128, 95],
  [188, 152, 122],
  [204, 176, 152],
  [218, 198, 180],
  [230, 216, 202],
  [238, 230, 221],
];

const tabela = (canal: number) => TONS.map((tom) => (tom[canal] / 255).toFixed(3)).join(" ");

const PINO = `
  <div class="mapa-pino">
    <svg viewBox="0 0 28 38" width="28" height="38" aria-hidden="true">
      <path d="M14 0C6.3 0 0 6.2 0 13.9 0 24.3 14 38 14 38s14-13.7 14-24.1C28 6.2 21.7 0 14 0Z" fill="#a9784f"/>
      <circle cx="14" cy="14" r="5" fill="#f4ebe1"/>
    </svg>
    <span>Biblioteca Pública<br/>Benedito Leite</span>
  </div>
`;

export function MapaBiblioteca() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elemento = ref.current;
    if (!elemento) return;
    let mapa: import("leaflet").Map | undefined;
    let ativo = true;

    import("leaflet").then((L) => {
      if (!ativo) return;
      const { latitude, longitude } = BIBLIOTECA.endereco.coordenadas;
      const toque = window.matchMedia("(pointer: coarse)").matches;

      mapa = L.map(elemento, {
        center: [latitude, longitude],
        zoom: 17,
        minZoom: 14,
        maxZoom: 19,
        scrollWheelZoom: false,
        dragging: !toque,
        zoomControl: false,
        attributionControl: false,
      });

      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19 }).addTo(mapa);
      L.control.zoom({ position: "bottomright", zoomInTitle: "Aproximar", zoomOutTitle: "Afastar" }).addTo(mapa);
      L.control.attribution({ position: "bottomleft", prefix: false })
        .addAttribution('© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>')
        .addTo(mapa);
      L.marker([latitude, longitude], {
        icon: L.divIcon({ html: PINO, className: "", iconSize: [28, 38], iconAnchor: [14, 38] }),
        title: BIBLIOTECA.nome,
        keyboard: false,
      }).addTo(mapa);
    });

    return () => {
      ativo = false;
      mapa?.remove();
    };
  }, []);

  return (
    <>
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <filter id="mapa-sepia" colorInterpolationFilters="sRGB">
          <feColorMatrix
            type="matrix"
            values=".2126 .7152 .0722 0 0 .2126 .7152 .0722 0 0 .2126 .7152 .0722 0 0 0 0 0 1 0"
          />
          <feComponentTransfer>
            <feFuncR type="table" tableValues={tabela(0)} />
            <feFuncG type="table" tableValues={tabela(1)} />
            <feFuncB type="table" tableValues={tabela(2)} />
          </feComponentTransfer>
        </filter>
      </svg>
      <div
        ref={ref}
        role="region"
        aria-label={`Mapa interativo com a localização da ${BIBLIOTECA.nome}, no Centro de São Luís`}
        className="mapa-biblioteca absolute inset-0 bg-[#ebe0d4]"
      />
    </>
  );
}
