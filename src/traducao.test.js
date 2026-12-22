import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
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
  for (const achado of html.matchAll(/(?:src|href|content)="(?:https:\/\/www\.pedroschell\.dev)?(\/[^"]+)"/g)) {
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

test("a política de segurança libera exatamente os scripts escritos na página", () => {
  const config = JSON.parse(readFileSync(new URL("vercel.json", raiz), "utf8"));
  const cabecalhos = config.headers.flatMap((regra) => regra.headers);
  const politica = cabecalhos.find((cabecalho) => cabecalho.key === "Content-Security-Policy").value;
  const liberados = politica.match(/'sha256-[^']+'/g);

  const escritos = [];
  for (const achado of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
    const digital = createHash("sha256").update(achado[1]).digest("base64");
    escritos.push("'sha256-" + digital + "'");
  }
  assert.deepEqual(liberados, escritos);
});
