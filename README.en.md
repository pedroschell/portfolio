# Portfolio

[Português](README.md)

Personal site of Pedro Henrique Schell, a software engineer focused on back-end and AI. It covers experience and education, production systems, API integrations, LLM automation, applications, and the skills and subagents published as open source.

**Website:** [pedroschell.dev](https://pedroschell.dev/github)

## Content

- **Experience and education:** timeline of work and studies.
- **Skills and systems:** technologies, languages and production systems, with API integrations.
- **AI and agents:** LLM applications, open-source subagents and skills.
- **Apps:** personal applications, with the architecture decision behind each.
- **Contact:** email, LinkedIn, GitHub and resume in PDF.

## Technologies

Plain HTML, CSS and JavaScript, with Vite as the build tool. Local fonts, no external runtime dependency. The site opens in Portuguese or English, following the browser, and has a language switch.

## Running

```bash
npm install
npm run dev
```

The local server opens at `http://localhost:5173`.

```bash
npm run build     # generates the dist folder
npm run preview   # serves the build
npm test          # checks translations and site files
```

## Structure

```
index.html              site content, in Portuguese
src/style.css           styles
src/idioma.js           language switch
src/en.js               English translation
src/traducao.test.js    tests
public/                 fonts, images and resumes in PDF
```

## License

[MIT](LICENSE)
