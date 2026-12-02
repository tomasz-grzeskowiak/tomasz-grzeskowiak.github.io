# Tomasz Grześkowiak — portfolio

Personal portfolio website: data, AI and enterprise automation.

**Live:** https://tomasz-grzeskowiak.github.io/

## Built with

React 19 · TypeScript · Vite · Tailwind CSS · Motion · Lucide icons. Deployed to GitHub Pages with GitHub Actions (`.github/workflows/deploy.yml`).

## Run locally

```bash
npm install
npm run dev      # development server
npm run build    # production build in dist/
```

## Structure

- `src/data.ts`: all content (profile, experience, skills, projects, case studies, galleries).
- `src/pages/`: home page and project pages.
- `src/components/`: timeline, presentation player, project cards, diagrams and animations.
- `public/`: portrait, project covers (`covers/`), screenshots and charts (`shots/`), CV in PDF.
- `cv/`: source of the CV. Edit `cv/cv.html`, then run `node cv/build.mjs` (needs `npm i -D playwright` and `npx playwright install chromium`), or open it in Chrome and print to PDF (A4, no margins, background graphics on).

Case studies from work are written at a general level: no internal names, code, screenshots, data or configuration.

See [CHANGELOG.md](CHANGELOG.md) for the version history.
