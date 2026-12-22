import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { en } from "./en.js";

const raiz = new URL("../", import.meta.url);
const html = readFileSync(new URL("index.html", raiz), "utf8");

function normalizar(texto) {
  return texto.replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
}

function lerTextos() {
  const semCodigo = html.replace(/<(script|style)[\s\S]*?<\/\1>/g, "");
  const textos = new Set();
  for (const achado of semCodigo.matchAll(/>([^<]+)</g)) {
    textos.add(normalizar(achado[1]));
  }
  for (const achado of semCodigo.matchAll(/(?:aria-label|alt|href|content)="([^"]*)"/g)) {
    textos.add(normalizar(achado[1]));
  }
  return textos;
}

test("toda tradução corresponde a um texto que existe na página", () => {
  const textos = lerTextos();
  const orfas = Object.keys(en).filter((chave) => !textos.has(chave));
  assert.deepEqual(orfas, []);
});

test("todo arquivo local citado na página existe", () => {
  const faltando = [];
  for (const achado of html.matchAll(/(?:src|href|content)="(\/[^"]+)"/g)) {
    const caminho = achado[1].slice(1);
    const existe = existsSync(new URL(caminho, raiz)) || existsSync(new URL("public/" + caminho, raiz));
    if (!existe) {
      faltando.push(achado[1]);
    }
  }
  assert.deepEqual(faltando, []);
});

test("todo link que abre em nova aba protege a página de origem", () => {
  const links = html.match(/<a [^>]*target="_blank"[^>]*>/g);
  const inseguros = links.filter((link) => !link.includes('rel="noopener noreferrer"'));
  assert.deepEqual(inseguros, []);
});
