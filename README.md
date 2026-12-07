# Tomasz Grześkowiak · portfolio

My personal portfolio: data, AI and enterprise automation. Three years as a SQL Server database administrator at Atos, now a Digitalization Developer at Siemens Gamesa · Siemens Energy · Omterra and a Software Engineering student at VIA University College, specialising in Machine Learning and AI Engineering.

**Website: [tomasz-grzeskowiak.github.io](https://tomasz-grzeskowiak.github.io/)**

[![Deploy to GitHub Pages](https://github.com/tomasz-grzeskowiak/tomasz-grzeskowiak.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/tomasz-grzeskowiak/tomasz-grzeskowiak.github.io/actions/workflows/deploy.yml)

![The home page: who I am, what I do right now and my skills](docs/screenshots/home.webp)

## What is on the site

The site has four pages, each made for one question a recruiter or a team lead might have.

| Page | Answers | What is there |
|---|---|---|
| [Home](https://tomasz-grzeskowiak.github.io/) | Who is this? | A short introduction, what I am doing right now, my skills, how I work in a team, and the way to the other pages |
| [Projects](https://tomasz-grzeskowiak.github.io/#/projects) | What has he built? | My own projects first, then work from industry and university systems, with a filter by area |
| [Experience](https://tomasz-grzeskowiak.github.io/#/experience) | Can he do the job? | The CV as a PDF at the top, then work history, education, certificates and languages |
| [About me](https://tomasz-grzeskowiak.github.io/#/about) | Who is he as a person? | A short presentation in nine chapters, from biotechnology and physiotherapy to software |

Every project has its own page with the problem, the solution, my part, a system diagram, the engineering decisions, screenshots or charts, and what I learned.

![Projects: my own projects first](docs/screenshots/projects.webp)

## Featured projects

| Project | What it is | Links |
|---|---|---|
| **DK Offshore Watch** | At what wave height do the crew boats of Danish offshore wind farms stay in port? Measured from a year of public ship positions (AIS) and wave data. Python, DuckDB, scikit-learn. | [Page](https://tomasz-grzeskowiak.github.io/#/project/dk-offshore-watch) · [Code](https://github.com/tomasz-grzeskowiak/dk-offshore-watch) · [Website](https://tomasz-grzeskowiak.github.io/dk-offshore-watch/) |
| **Danish Power Watch** | When is Danish electricity cleanest and cheapest tomorrow? A CO₂ forecast retrained every evening on Energinet's open data. Python, scikit-learn, GitHub Actions. | [Page](https://tomasz-grzeskowiak.github.io/#/project/dk-power-watch) · [Code](https://github.com/tomasz-grzeskowiak/dk-power-watch) · [Dashboard](https://tomasz-grzeskowiak.github.io/dk-power-watch/) |
| **Bestiary for D&D 5e** | Search, filters, stat blocks and an encounter builder for 334 monsters. React, TypeScript, 83 tests. | [Page](https://tomasz-grzeskowiak.github.io/#/project/bestiary) · [Code](https://github.com/tomasz-grzeskowiak/dnd-bestiary) |
| **Machine Learning 1** | Six coursework notebooks: regression, classification, a neural network and clustering. | [Page](https://tomasz-grzeskowiak.github.io/#/project/ml-coursework) · [Code](https://github.com/tomasz-grzeskowiak/VIA-MAL1-Machine-Learning) |

<p>
  <img src="docs/screenshots/project.webp" width="49%" alt="A project page: DK Offshore Watch">
  <img src="docs/screenshots/project-diagram.webp" width="49%" alt="A system diagram on a project page">
</p>

## Design

- **Light by default, dark on request.** A phthalo-green accent on a calm light background; the theme toggle is remembered between visits.
- **Works on a phone.** Every page adapts to phone width; galleries and grids fall back to one column.
- **Gentle motion only.** Reveal-on-scroll, count-up numbers and small idle animations, all switched off when the system asks for reduced motion.
- **Content first.** Plain language, real numbers and screenshots from the live projects instead of stock images.

<p>
  <img src="docs/screenshots/home-dark.webp" width="62%" alt="The home page in dark mode">
  &nbsp;
  <img src="docs/screenshots/phone.webp" width="24%" alt="The home page on a phone">
</p>

## How it is built

React 19 · TypeScript · Vite · Tailwind CSS 4 · Motion · Lucide icons · Inter and JetBrains Mono fonts.

- **One data file.** All content lives in [`src/data.ts`](src/data.ts): profile, experience, skills, projects, case studies, galleries and deep dives. Adding a project means adding data, not markup.
- **Hash routing.** `#/`, `#/projects`, `#/experience`, `#/about` and `#/project/<id>`, so every page works on GitHub Pages without a server and can be linked directly.
- **Static and fast.** No backend and no tracking. Images are WebP, covers are hand-made SVG.
- **Deployed by GitHub Actions.** [`deploy.yml`](.github/workflows/deploy.yml) type-checks, builds and publishes `dist/` to GitHub Pages on every push to `main`.

![Experience: the CV at the top](docs/screenshots/experience.webp)

## Run locally

Windows PowerShell:

```powershell
npm install
npm run dev       # development server
npm run build     # type check and production build in dist/
npm run preview   # serve the production build
```

Uses Node.js 22, the same version as the deploy workflow.

## Project structure

```
src/
  data.ts           all content: profile, experience, projects, case studies, galleries
  App.tsx           hash router, header, theme toggle
  pages/            Home, Projects, Experience, About, ProjectPage
  components/       project cards, system diagrams, timeline, presentation player, animations
  styles.css        theme variables (light and dark) and all styles
public/
  covers/           project covers (SVG)
  shots/            screenshots and charts on project pages (WebP)
  Tomasz_Grzeskowiak_CV.pdf
cv/                 source of the CV (HTML) and the script that prints it to PDF
docs/screenshots/   screenshots for this README
```

To update the CV, edit `cv/cv.html`, then run `node cv/build.mjs` (needs `npm i -D playwright` and `npx playwright install chromium`), or open it in Chrome and print to PDF (A4, no margins, background graphics on).

## Content rules

Case studies from work are written at a general level: no internal names, code, screenshots, data or configuration. My own projects use public data only.

Version history: [CHANGELOG.md](CHANGELOG.md).

## Contact

[LinkedIn](https://www.linkedin.com/in/tomasz-grzeskowiak) · [GitHub](https://github.com/tomasz-grzeskowiak) · email on the [website](https://tomasz-grzeskowiak.github.io/#/experience)
