import { inject } from "@vercel/analytics";
import { en } from "./en.js";

// Initialize Vercel Web Analytics
inject();

const raiz = document.documentElement;
const botao = document.querySelector(".idioma");
const ATRIBUTOS = ["aria-label", "alt", "href", "content"];
const trocas = [];

function normalizar(texto) {
  return texto.replace(/\s+/g, " ").trim();
}

// Guarda cada texto e atributo que muda, com as duas versões, para trocar nos dois sentidos.
function coletarTextos() {
  const leitor = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
  while (leitor.nextNode()) {
    const no = leitor.currentNode;
    if (no.parentElement.closest("script, style, .idioma")) {
      continue;
    }
    const chave = normalizar(no.data);
    if (Object.hasOwn(en, chave)) {
      const pt = no.data;
      const inicio = pt.match(/^\s*/)[0];
      const fim = pt.match(/\s*$/)[0];
      trocas.push({ pt: pt, en: inicio + en[chave] + fim, aplicar: (valor) => { no.data = valor; } });
    } else if (import.meta.env.DEV && /[à-úÀ-Ú]/.test(chave) && !no.parentElement.closest(".cargo-empresa")) {
      console.warn("Sem tradução em src/en.js:", chave);
    }
  }
}

function coletarAtributos() {
  ATRIBUTOS.forEach((nome) => {
    document.querySelectorAll("[" + nome + "]").forEach((elemento) => {
      const pt = elemento.getAttribute(nome);
      if (Object.hasOwn(en, pt)) {
        trocas.push({ pt: pt, en: en[pt], aplicar: (valor) => { elemento.setAttribute(nome, valor); } });
      }
    });
  });
}

function aplicarIdioma(idioma) {
  trocas.forEach((troca) => {
    troca.aplicar(troca[idioma]);
  });

  if (idioma === "en") {
    raiz.lang = "en";
    botao.setAttribute("aria-label", "PT / EN: switch to Portuguese");
  } else {
    raiz.lang = "pt-BR";
    botao.setAttribute("aria-label", "PT / EN: mudar para inglês");
  }
}

// Os textos têm tamanhos diferentes: mantém na tela o mesmo bloco que a pessoa estava lendo.
function manterPosicao(mudar) {
  const blocos = [...document.querySelectorAll(".hero, .secao > *, .cartao")];
  const referencia = blocos.find((bloco) => bloco.getBoundingClientRect().top >= 0);
  if (!referencia || window.scrollY === 0) {
    mudar();
    return;
  }
  const antes = referencia.getBoundingClientRect().top;
  mudar();
  const depois = referencia.getBoundingClientRect().top;
  window.scrollBy({ top: depois - antes, behavior: "instant" });
}

function guardarEscolha(idioma) {
  try {
    localStorage.setItem("idioma", idioma);
  } catch {
    // Navegador sem armazenamento: a escolha vale só para esta visita.
  }
  const endereco = new URL(location.href);
  if (endereco.searchParams.has("lang")) {
    endereco.searchParams.delete("lang");
    history.replaceState(null, "", endereco);
  }
}

coletarTextos();
coletarAtributos();

if (raiz.lang === "en") {
  aplicarIdioma("en");
}
raiz.classList.remove("traduzindo");

botao.addEventListener("click", () => {
  let novo = "en";
  if (raiz.lang === "en") {
    novo = "pt";
  }
  manterPosicao(() => aplicarIdioma(novo));
  guardarEscolha(novo);
});
