---
name: Portfólio Pedro Schell
description: Portfólio de engenharia de software, escuro, com um único acento ciano.
colors:
  ciano: "#4fb8cc"
  fundo: "#0a0b0d"
  texto: "#e8eaed"
  texto-secundario: "#8f979f"
  lilas-estudos: "#b79cf2"
  divisor: "#23272c"
  superficie: "rgba(255, 255, 255, 0.03)"
  superficie-no: "rgba(255, 255, 255, 0.05)"
  borda-ciano: "rgba(79, 184, 204, 0.22)"
  borda-neutra: "rgba(255, 255, 255, 0.1)"
typography:
  display:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "clamp(2.75rem, 1.2rem + 3.6vw, 6.875rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "clamp(1.1875rem, 1.3vw, 1.75rem)"
    fontWeight: 500
    letterSpacing: "0.14em"
  title:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "1.125rem"
    lineHeight: 1.6
  label:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "0.875rem"
rounded:
  etiqueta: "0.5625rem"
  item: "0.875rem"
  cartao: "1.4375rem"
  pilula: "62.4375rem"
spacing:
  interno: "0.9375rem"
  entre-cartoes: "1.4375rem"
  cartao: "1.625rem"
  secao: "4.125rem"
components:
  cartao:
    backgroundColor: "{colors.superficie}"
    rounded: "{rounded.cartao}"
    padding: "{spacing.cartao}"
  botao-primario:
    backgroundColor: "{colors.ciano}"
    textColor: "{colors.fundo}"
    rounded: "{rounded.pilula}"
    padding: "0.875rem 1.625rem"
  etiqueta:
    typography: "{typography.label}"
    rounded: "{rounded.etiqueta}"
    padding: "0.125rem 0.625rem"
---

# Design System: Portfólio Pedro Schell

## Overview

**Norte: "O sistema funcionando."** O site convence mostrando como cada projeto
funciona de verdade. O visual é escuro e contido, e a cor forte fica dentro das
prévias.

## Colors

- **Ciano** (`ciano`): único acento. Link, número, botão primário e caminho do dado.
- **Texto** e **texto secundário**: títulos e valores no claro, parágrafos no cinza.
- **Lilás** (`lilas-estudos`): só para formação e estudos na carreira.

**Regra do acento único.** Vale para a interface: texto, link, botão e borda.
Dentro da prévia cada projeto tem a própria paleta, e o logo dos apps mantém a dele.

## Typography

**Space Grotesk** para o que se lê. **JetBrains Mono** para rótulo, etiqueta,
status e título de seção.

**Regra do legível.** Texto dentro de prévia tem pelo menos 12 px em 1440 e em
390 px de tela. Abaixo disso a cena encolhe junto com o cartão. Se não couber em
390, corte texto em vez de reduzir a letra.

## Layout

- Tudo em `rem`; no layout deitado a raiz escala com a tela.
- Deitado: cartões lado a lado. Em pé (`orientation: portrait`) ou abaixo de
  `30em`: uma coluna.
- O fluxograma da abertura tem duas versões, `fluxo-desktop` e `fluxo-mobile`. Não
  encolha a versão de desktop.

## Elevation & Depth

Plano em repouso: profundidade vem de borda fina e diferença de tom. No hover, o
cartão sobe 4px e ganha contorno ciano de 1px. Sem brilho colorido.

## Shapes

Cantos arredondados em toda superfície. Nó do fluxograma da abertura é retângulo.

## Components

### Cartão de projeto
Prévia em cima, corpo embaixo: nome, a dor, o que resolvi, número, etiquetas, link.

### Cartão de app
Sem prévia. Logo de 5rem (4rem no celular) ao lado do nome e do status.

### Prévia do projeto
- Cena parada, sem animação, em HTML e CSS no próprio `index.html`, sem biblioteca.
- Uma ideia única por projeto. Não repita composição nem paleta entre cartões:
  - Central de Relatórios: relatório claro de frente, KPIs, rosca e mês a mês.
  - Fechamento Semanal: quadro kanban laranja e vinho, com terminal.
  - Ata → Tarefa: ata em perspectiva com frases destacadas e a mensagem enviada.
  - Estudo de Mercado: Sudeste em relevo e a página de público do estudo.
- Medida em `calc(var(--px) * N)`: `--px` é 1px no desenho de 628 de largura (326 no
  cartão estreito), então a cena escala com o cartão. Não use `--u`, que é da abertura.
- Dois arranjos: cartão a partir de 480px e abaixo disso, por `@container`.
- Altura de 436 no arranjo largo, para os títulos dos cartões vizinhos alinharem.
- `role="img"` e `aria-label` descrevendo a cena.

## Do's and Don'ts

### Do:
- **Do** conferir cada etapa da prévia no código ou no README do projeto.
- **Do** usar número que tenha origem (README, banco, histórico).
- **Do** conferir em 1440, 390 e 320 px antes de aprovar.

### Don't:
- **Don't** inventar métrica, pessoa ou resultado. Exceção: a Central de Relatórios
  usa números fictícios, coerentes entre si e com o aviso "dados de exemplo".
- **Don't** citar nome de cliente; use nicho ou quantidade.
- **Don't** pôr print inteiro reduzido no cartão: fica ilegível.
- **Don't** simular janela de navegador. O kanban do Fechamento é representação do
  processo, não tela do sistema.
