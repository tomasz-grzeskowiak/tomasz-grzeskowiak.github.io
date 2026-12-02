// Builds public/Tomasz_Grzeskowiak_CV.pdf from cv/cv.html with headless Chromium.
// Needs Playwright once: `npx playwright install chromium` (or: npm i -D playwright).
// Run from the project root: `node cv/build.mjs`
import { chromium } from "playwright";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, "..", "public", "Tomasz_Grzeskowiak_CV.pdf");

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(pathToFileURL(join(here, "cv.html")).href, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.pdf({
  path: out,
  format: "A4",
  printBackground: true,
  margin: { top: "0", right: "0", bottom: "12mm", left: "0" },
  displayHeaderFooter: true,
  headerTemplate: "<span></span>",
  footerTemplate:
    '<div style="width:100%;font:7px Inter,Arial,sans-serif;color:#8a8594;padding:0 16mm;display:flex;justify-content:space-between">' +
    "<span>Tomasz Grześkowiak · CV</span><span><span class=\"pageNumber\"></span> / <span class=\"totalPages\"></span></span></div>",
});
await browser.close();
console.log("Wrote", out);
