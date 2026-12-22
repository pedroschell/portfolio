# Portfólio

[English](README.en.md)

Site pessoal de Pedro Henrique Schell, engenheiro de software com foco em back-end e IA. Reúne experiência e formação, sistemas em produção, integrações de API, automações com LLM, aplicativos e as skills e subagentes publicados como open source.

**Site:** [pedroschell.dev](https://pedroschell.dev/github)

## Conteúdo

- **Experiência e formação:** linha do tempo com trabalho e estudos.
- **Competências e sistemas:** tecnologias, idiomas e sistemas em produção, com integrações de API.
- **IA e agentes:** aplicações com LLM, subagentes e skills open source.
- **Apps:** aplicativos próprios, com a decisão de arquitetura de cada um.
- **Contato:** e-mail, LinkedIn, GitHub e currículo em PDF.

## Tecnologias

HTML, CSS e JavaScript sem framework, com Vite como ferramenta de build. Fontes locais, sem dependência externa em tempo de execução. O site abre em português ou inglês, conforme o navegador, e tem seletor de idioma.

## Como rodar

```bash
npm install
npm run dev
```

O servidor local abre em `http://localhost:5173`.

```bash
npm run build     # gera a pasta dist
npm run preview   # serve o build
npm test          # confere traduções e arquivos do site
```

## Estrutura

```
index.html              conteúdo do site, em português
src/style.css           estilos
src/idioma.js           troca de idioma
src/en.js               tradução para o inglês
src/traducao.test.js    testes
public/                 fontes, imagens e currículos em PDF
```

## Licença

[MIT](LICENSE)
