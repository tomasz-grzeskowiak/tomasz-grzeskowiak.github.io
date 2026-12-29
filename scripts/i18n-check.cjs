// Checks the Polish and Danish texts against the site: every text the site shows must have a translation with the
// same numbers, the same <tags> and {values}, and the same paragraphs. Texts written straight into the pages,
// outside t(), are reported too. The build runs it, so a new project cannot go out half translated.
//
// Usage: npm run i18n
const fs = require("fs");
const os = require("os");
const path = require("path");
const ts = require("typescript");
const esbuild = require("esbuild");

const ROOT = path.join(__dirname, "..");
const SRC = path.join(ROOT, "src");
const LANGS = { pl: 3, da: 2 }; // the language and how many plural forms it has
// Fields without words to translate: the ones src/i18n skips, plus names, tags and dates.
const SKIP = new Set(["id", "icon", "color", "src", "url", "link", "thumb", "repo", "demo", "cv", "email", "linkedin", "github", "areas", "tags", "name", "plate", "when", "period", "value"]);
// Exports of data.ts whose words are not shown as they are.
const SKIP_TOP = new Set(["profile", "stats", "experience", "skills"]);
const UNUSED = new Set(["ProfileCard.tsx"]);

// Names and the like, the same in every language.
const NAMES = new Set(["Tomasz", "Grześkowiak", "Tomasz Grześkowiak", "GitHub", "LinkedIn", "VIA University College", "Omterra", "Siemens Gamesa · Siemens Energy", ".md"]);

const problems = [];
const texts = new Map(); // English text → where it is used
const add = (text, where) => { if (/[A-Za-z]{2}/.test(text) && !texts.has(text)) texts.set(text, where); };

// Texts in the pages
(function files(dir) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) { if (f !== "i18n") files(p); continue; }
    if (!f.endsWith(".tsx") || UNUSED.has(f)) continue;
    const file = ts.createSourceFile(p, fs.readFileSync(p, "utf8"), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
    (function visit(n) {
      if (ts.isCallExpression(n) && /^(t|tn|tx|underlined)$/.test(n.expression.getText())) {
        const arg = n.arguments[n.expression.getText() === "tn" ? 1 : 0];
        if (arg && ts.isStringLiteralLike(arg)) add(arg.text, f);
      }
      const line = () => file.getLineAndCharacterOfPosition(n.getStart()).line + 1;
      if (ts.isJsxText(n) && /[A-Za-z]{2}/.test(n.text) && !NAMES.has(n.text.trim())) problems.push(`${f}:${line()} text outside t(): ${n.text.trim()}`);
      if (ts.isJsxAttribute(n) && /^(aria-label|title|alt|placeholder)$/.test(n.name.getText()) && n.initializer && ts.isStringLiteral(n.initializer) && /[A-Za-z]{2}/.test(n.initializer.text) && !NAMES.has(n.initializer.text)) problems.push(`${f}:${line()} ${n.name.getText()} outside t(): ${n.initializer.text}`);
      ts.forEachChild(n, visit);
    })(file);
  }
})(SRC);

// Texts in the content
const out = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "i18n-")), "data.cjs");
esbuild.buildSync({ entryPoints: [path.join(SRC, "data.ts")], bundle: true, format: "cjs", outfile: out, logLevel: "error" });
const data = require(out);
fs.rmSync(path.dirname(out), { recursive: true });
(function walk(v, where) {
  if (typeof v === "string") add(v, where);
  else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) {
    if (!Array.isArray(v) && (SKIP.has(k) || (!where && SKIP_TOP.has(k)))) continue;
    if (where && k === "projects") continue; // ids of related projects
    walk(x, where ? `${where}.${k}` : k);
  }
})({ ...data }, "");
const certs = JSON.parse(fs.readFileSync(path.join(SRC, "certificates.json"), "utf8"));
for (const c of certs.categories) [c.title, c.subtitle, c.note].forEach((x) => x && add(x, "certificates.json"));
for (const i of certs.items) [i.note, i.applied].forEach((x) => x && add(x, "certificates.json"));

// "4,078", "4.078" and "4 078" are the same number, and so are "1.46" and "1,46".
const numbers = (s, english) => (english ? s.replace(/(\d),(?=\d{3}(?!\d))/g, "$1") : s.replace(/(\d)[.\u00a0 ](?=\d{3}(?!\d))/g, "$1").replace(/(\d),(\d)/g, "$1.$2")).match(/\d+(\.\d+)?/g) || [];
const tags = (s) => (s.match(/<\/?[a-z]>|\{\w+\}/g) || []).sort().join(" ");
const paragraphs = (s) => s.split("\n\n").length;
// Said in words or written another way in the translation, on purpose.
const NUMBERS_OK = [/24\/7/, /\bmoulding 101\b/, /€620k/, /15-minute/];

for (const [lang, forms] of Object.entries(LANGS)) {
  const dict = JSON.parse(fs.readFileSync(path.join(SRC, "i18n", `${lang}.json`), "utf8"));
  const say = (what, en) => problems.push(`${lang}: ${what}: ${JSON.stringify(en.length > 90 ? en.slice(0, 90) + "…" : en)} (${texts.get(en) ?? "not used"})`);
  for (const en of texts.keys()) {
    const tr = dict[en];
    if (!tr) { say("no translation", en); continue; }
    if (/^\{n\} .*\|/.test(en)) { if (tr.split("|").length !== forms) say(`needs ${forms} plural forms`, en); continue; }
    if (tags(en) !== tags(tr)) say("different <tags> or {values}", en);
    if (paragraphs(en) !== paragraphs(tr)) say("different paragraphs", en);
    if (!NUMBERS_OK.some((r) => r.test(en)) && numbers(en, true).sort().join(" ") !== numbers(tr, false).sort().join(" ")) say("different numbers", en);
  }
  for (const en of Object.keys(dict)) if (!texts.has(en)) say("translation of a text that is gone", en);
}

if (problems.length) {
  console.error(problems.join("\n") + `\n\n${problems.length} problem(s) in the translations.`);
  process.exit(1);
}
console.log(`Translations: ${texts.size} texts, complete in ${Object.keys(LANGS).join(" and ")}.`);
