import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { projects } from './src/data';

const SITE = 'https://tomasz-grzeskowiak.github.io/';
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// A small page for each project at /p/<id>/. Link previews (LinkedIn, Slack, Teams, messengers) never see the part
// of a link after "#", so they read this page's title, description and picture (public/og/<id>.jpg, from
// npm run og). A visitor is sent straight on to the project, in the language of the link (?lang=pl).
function sharePages(): Plugin {
  return {
    name: 'share-pages',
    apply: 'build',
    generateBundle() {
      for (const p of projects) {
        const title = esc(`${p.title} — Tomasz Grześkowiak`);
        const text = esc(p.description);
        const url = `${SITE}p/${p.id}/`;
        const target = `../../#/project/${p.id}`;
        const source = `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${title}</title>
<meta name="description" content="${text}" />
<link rel="canonical" href="${url}" />
<meta property="og:type" content="article" />
<meta property="og:site_name" content="Tomasz Grześkowiak" />
<meta property="og:title" content="${title}" />
<meta property="og:description" content="${text}" />
<meta property="og:url" content="${url}" />
<meta property="og:image" content="${SITE}og/${p.id}.jpg" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="${esc(p.title)}: ${esc(p.category)}" />
<meta name="twitter:card" content="summary_large_image" />
<script>location.replace('../../' + location.search + ${JSON.stringify(`#/project/${p.id}`)})</script>
</head>
<body><p><a href="${target}">${esc(p.title)}</a></p></body>
</html>
`;
        this.emitFile({ type: 'asset', fileName: `p/${p.id}/index.html`, source });
      }
    },
  };
}

// main.tsx loads the language before the app, so the browser would learn about the app's file late. This asks for it at once.
function preloadApp(): Plugin {
  return {
    name: 'preload-app',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        const app = Object.values(ctx.bundle ?? {}).find((f) => f.type === 'chunk' && f.facadeModuleId?.endsWith('/src/App.tsx'));
        return app ? [{ tag: 'link', attrs: { rel: 'modulepreload', crossorigin: true, href: `./${app.fileName}` }, injectTo: 'head' as const }] : [];
      },
    },
  };
}

export default defineConfig({ base: './', plugins: [react(), tailwindcss(), sharePages(), preloadApp()] });
