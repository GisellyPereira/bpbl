"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useRef } from "react";
import { BIBLIOTECA } from "@/conteudo/biblioteca";

const TONS_MARROM = [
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

const TONS_CINZA = [
  [92, 92, 92],
  [108, 108, 108],
  [124, 124, 124],
  [140, 140, 140],
  [158, 158, 158],
  [176, 176, 176],
  [194, 194, 194],
  [208, 208, 208],
  [220, 220, 220],
  [229, 229, 229],
  [236, 236, 236],
];

function criarPaleta(tons: number[][]) {
  return Array.from({ length: 256 }, (_, valor) => {
    const posicao = (valor / 255) * (tons.length - 1);
    const inicio = Math.min(Math.floor(posicao), tons.length - 2);
    const fracao = posicao - inicio;
    return tons[inicio].map((tom, canal) => Math.round(tom + (tons[inicio + 1][canal] - tom) * fracao));
  });
}

const PALETAS = {
  marrom: { cores: criarPaleta(TONS_MARROM), fundo: "#ebe0d4", pino: "#a9784f", miolo: "#f4ebe1" },
  cinza: { cores: criarPaleta(TONS_CINZA), fundo: "#e6e6e6", pino: "#5f5f5f", miolo: "#f2f2f2" },
};

type TomDoMapa = keyof typeof PALETAS;

function tingir(imagem: HTMLImageElement, tela: HTMLCanvasElement, PALETA: number[][]) {
  tela.width = imagem.naturalWidth;
  tela.height = imagem.naturalHeight;
  const contexto = tela.getContext("2d", { willReadFrequently: true });
  if (!contexto) return;
  contexto.drawImage(imagem, 0, 0);
  const pixels = contexto.getImageData(0, 0, tela.width, tela.height);
  const dados = pixels.data;
  for (let i = 0; i < dados.length; i += 4) {
    const cor =
      PALETA[
        Math.round(
          0.2126 * dados[i] + 0.7152 * dados[i + 1] + 0.0722 * dados[i + 2],
        )
      ];
    dados[i] = cor[0];
    dados[i + 1] = cor[1];
    dados[i + 2] = cor[2];
  }
  contexto.putImageData(pixels, 0, 0);
}

const pino = (tom: TomDoMapa) => `
  <div class="mapa-pino mapa-pino--${tom}">
    <svg viewBox="0 0 28 38" width="28" height="38" aria-hidden="true">
      <path d="M14 0C6.3 0 0 6.2 0 13.9 0 24.3 14 38 14 38s14-13.7 14-24.1C28 6.2 21.7 0 14 0Z" fill="${PALETAS[tom].pino}"/>
      <circle cx="14" cy="14" r="5" fill="${PALETAS[tom].miolo}"/>
    </svg>
    <span>Biblioteca Pública<br/>Benedito Leite</span>
  </div>
`;

export function MapaBiblioteca({ tom = "marrom" }: { tom?: TomDoMapa }) {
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

      class CamadaTingida extends L.TileLayer {
        createTile(
          coordenadas: import("leaflet").Coords,
          pronto: import("leaflet").DoneCallback,
        ) {
          const tela = document.createElement("canvas");
          const imagem = new Image();
          imagem.crossOrigin = "anonymous";
          imagem.onload = () => {
            tingir(imagem, tela, PALETAS[tom].cores);
            pronto(undefined, tela);
          };
          imagem.onerror = () =>
            pronto(new Error("Falha ao carregar o mapa"), tela);
          imagem.src = this.getTileUrl(coordenadas);
          return tela;
        }
      }

      new CamadaTingida("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
      }).addTo(mapa);
      L.control
        .zoom({
          position: "bottomright",
          zoomInTitle: "Aproximar",
          zoomOutTitle: "Afastar",
        })
        .addTo(mapa);
      L.control
        .attribution({ position: "bottomleft", prefix: false })
        .addAttribution(
          '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>',
        )
        .addTo(mapa);
      L.marker([latitude, longitude], {
        icon: L.divIcon({
          html: pino(tom),
          className: "",
          iconSize: [28, 38],
          iconAnchor: [14, 38],
        }),
        title: BIBLIOTECA.nome,
        keyboard: false,
      }).addTo(mapa);
    });

    return () => {
      ativo = false;
      mapa?.remove();
    };
  }, [tom]);

  return (
    <div
      ref={ref}
      role="region"
      aria-label={`Mapa interativo com a localização da ${BIBLIOTECA.nome}, no Centro de São Luís`}
      className="mapa-biblioteca absolute inset-0"
      style={{ backgroundColor: PALETAS[tom].fundo }}
    />
  );
}
