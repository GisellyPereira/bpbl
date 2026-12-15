import { cpSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const pacote = dirname(createRequire(import.meta.url).resolve("pdfjs-dist/package.json"));
const destino = join(raiz, "public", "pdfjs");
const PASTAS = ["wasm", "cmaps", "standard_fonts", "iccs"];

rmSync(destino, { recursive: true, force: true });
mkdirSync(destino, { recursive: true });
for (const pasta of PASTAS) cpSync(join(pacote, pasta), join(destino, pasta), { recursive: true });
