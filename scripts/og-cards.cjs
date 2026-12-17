// Draws the link preview pictures (1200 x 630) that LinkedIn, Slack, Teams and messengers show for a link:
// public/og/portfolio.jpg for the site, and public/og/<id>.jpg for every project (used by the pages in /p/<id>/).
// Run after changing a project's title, description or cover:  npm run og   (uses Microsoft Edge)
const fs = require("fs");
const path = require("path");
const esbuild = require("esbuild");
const { chromium } = require("playwright");

const ROOT = path.join(__dirname, "..");
const OUT = path.join(ROOT, "public", "og");

// The project list comes straight from src/data.ts.
function loadData() {
  const { outputFiles } = esbuild.buildSync({ entryPoints: [path.join(ROOT, "src", "data.ts")], bundle: true, format: "cjs", platform: "node", write: false });
  const m = new module.constructor();
  m._compile(outputFiles[0].text, "data.cjs");
  return m.exports;
}

const dataUrl = (file, type) => `data:${type};base64,${fs.readFileSync(file).toString("base64")}`;
const mod = (p) => path.join(ROOT, "node_modules", p);
const face = (family, file, style, weight, range) =>
  `@font-face{font-family:"${family}";font-style:${style};font-weight:${weight};src:url(${dataUrl(mod(file), "font/woff2")}) format("woff2");unicode-range:${range}}`;
const LATIN = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD";
const EXT = "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1E00-1E9F,U+20A0-20AB,U+2C60-2C7F,U+A720-A7FF";
const N = "@fontsource-variable/newsreader/files/newsreader-";
const FONTS = [
  face("News", N + "latin-opsz-normal.woff2", "normal", "200 800", LATIN),
  face("News", N + "latin-ext-opsz-normal.woff2", "normal", "200 800", EXT),
  face("News", N + "latin-opsz-italic.woff2", "italic", "200 800", LATIN),
  face("News", N + "latin-ext-opsz-italic.woff2", "italic", "200 800", EXT),
  face("Inter", "@fontsource-variable/inter/files/inter-latin-wght-normal.woff2", "normal", "100 900", LATIN),
  face("Inter", "@fontsource-variable/inter/files/inter-latin-ext-wght-normal.woff2", "normal", "100 900", EXT),
  face("Mono", "@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2", "normal", "500", LATIN),
  face("Mono", "@fontsource/jetbrains-mono/files/jetbrains-mono-latin-ext-500-normal.woff2", "normal", "500", EXT),
].join("\n");

// The site's light colours: white ground, navy ink, brass accent, a sand panel.
const CSS = `${FONTS}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1200px;height:630px;overflow:hidden;background:#fff;color:#1d2230;font-family:Inter,sans-serif}
.card{position:relative;display:grid;grid-template-columns:640px 560px;width:1200px;height:630px}
.copy{display:flex;flex-direction:column;padding:62px 40px 54px 64px;min-width:0}
.rule{width:56px;height:2px;background:#a4885f;margin-bottom:22px}
.eyebrow{font:500 14px/1.4 Mono,monospace;letter-spacing:.12em;text-transform:uppercase;color:#7d6340}
h1{font:400 66px/1.04 News,Georgia,serif;letter-spacing:-.025em;margin-top:18px;text-wrap:balance}
h1.name{font-size:92px;line-height:.98;letter-spacing:-.035em}
.role{font:italic 400 30px/1.25 News,Georgia,serif;color:#a4885f;margin-top:22px;text-wrap:balance}
p{font-size:22px;line-height:1.5;color:#525866;margin-top:18px;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}
.foot{margin-top:auto;display:flex;align-items:baseline;gap:14px;padding-top:24px}
.foot b{font:500 24px/1 News,Georgia,serif;letter-spacing:-.02em}
.foot span{font:500 15px/1 Mono,monospace;color:#525866}
.art{position:relative;background:#f7f3ee;border-left:1px solid #ebe3d7;display:grid;place-items:center}
.cover{width:468px;aspect-ratio:16/10;border-radius:16px;overflow:hidden;box-shadow:0 30px 60px -28px rgba(29,34,48,.55);transform:rotate(1.5deg);background:#fff}
.cover img{width:100%;height:100%;object-fit:cover;display:block}
.photo{width:400px;height:520px;border-radius:16px;overflow:hidden;box-shadow:0 30px 60px -30px rgba(29,34,48,.5)}
.photo img{width:100%;height:100%;object-fit:cover;object-position:center 30%;display:block}
.pf-card{position:relative;width:1200px;height:630px;display:grid;grid-template-columns:600px 600px;overflow:hidden;color:#f7f3ee;
  background:radial-gradient(900px 620px at 8% 0%,#2c3346 0%,transparent 62%),radial-gradient(700px 520px at 100% 100%,#3a3020 0%,transparent 62%),linear-gradient(160deg,#141823,#1d2230)}
.pf-copy{display:flex;flex-direction:column;padding:72px 0 62px 76px}
.pf-copy .rule{background:#d8c39f}
.pf-copy .eyebrow{color:#d8c39f;font-size:15px}
.pf-copy h1{font:400 140px/.92 News,Georgia,serif;letter-spacing:-.04em;margin-top:30px;color:#f7f3ee}
.pf-role{font:italic 400 36px/1.2 News,Georgia,serif;color:#d8c39f;margin-top:26px}
.pf-copy p{font-size:22px;color:rgba(247,243,238,.74);margin-top:14px}
.pf-url{margin-top:auto;font:500 16px/1 Mono,monospace;letter-spacing:.04em;color:rgba(247,243,238,.62)}
.pf-fan{position:relative}
.pf-fan img{position:absolute;left:50%;top:50%;width:390px;aspect-ratio:16/10;object-fit:cover;border-radius:16px;border:1px solid rgba(255,255,255,.16);
  box-shadow:0 34px 60px -22px rgba(0,0,0,.75);transform:translate(-50%,-50%) translate(var(--x),var(--y)) rotate(var(--r))}`;

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const page = (copy, art) => `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body><div class="card"><div class="copy">${copy}</div><div class="art">${art}</div></div></body></html>`;
const foot = `<div class="foot"><b>Tomasz Grześkowiak</b><span>tomasz-grzeskowiak.github.io</span></div>`;
const image = (file) => dataUrl(path.join(ROOT, "public", file), file.endsWith(".svg") ? "image/svg+xml" : "image/webp");

(async () => {
  const { projects } = loadData();
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ channel: "msedge" });
  const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  const shoot = async (html, name) => {
    await tab.setContent(html, { waitUntil: "load" });
    await tab.evaluate(() => document.fonts.ready);
    await tab.screenshot({ path: path.join(OUT, name), type: "jpeg", quality: 88 });
    console.log("wrote public/og/" + name);
  };

  // The site's own card: a title and three project covers, no portrait.
  const fan = [["brickops.svg", "-18px", "-112px", "-7deg"], ["dkpower.svg", "70px", "-4px", "4deg"], ["rebite.svg", "0px", "112px", "-2deg"]]
    .map(([f, x, y, r]) => `<img src="${image("covers/" + f)}" style="--x:${x};--y:${y};--r:${r}" alt="">`).join("");
  await shoot(
    `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body><div class="pf-card">
      <div class="pf-copy"><div class="rule"></div><div class="eyebrow">Tomasz Grześkowiak</div><h1>Portfolio</h1>
        <div class="pf-role">Data, AI &amp; enterprise automation</div><p>Software engineer: projects, case studies and CV</p>
        <div class="pf-url">tomasz-grzeskowiak.github.io</div></div>
      <div class="pf-fan">${fan}</div></div></body></html>`,
    "portfolio.jpg",
  );
  for (const p of projects) {
    await shoot(
      page(
        `<div class="rule"></div><div class="eyebrow">${esc(p.category)}</div><h1>${esc(p.title)}</h1><p>${esc(p.description)}</p>${foot}`,
        `<div class="cover"><img src="${image(p.thumb)}" alt=""></div>`,
      ),
      `${p.id}.jpg`,
    );
  }
  await browser.close();
})();
