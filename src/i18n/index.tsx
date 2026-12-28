import { Fragment, type ReactNode } from "react";

// The site is written in English. src/i18n/pl.json and da.json hold the translations, keyed by the English text,
// and only the chosen one is downloaded. A text without a translation stays in English; `npm run i18n` lists
// such texts and stops the build.
export type Lang = "en" | "pl" | "da";
export const LANGS: [Lang, string, string][] = [["en", "EN", "English"], ["pl", "PL", "Polski"], ["da", "DA", "Dansk"]];
const isLang = (v: string | null): v is Lang => LANGS.some(([l]) => l === v);

// ?lang=da in the address wins, so a link can be sent in one language; then the last choice; then English.
function readLang(): Lang {
  const asked = new URLSearchParams(location.search).get("lang");
  if (isLang(asked)) return asked;
  try {
    const saved = localStorage.getItem("lang");
    if (isLang(saved)) return saved;
  } catch { /* storage unavailable */ }
  return "en";
}

export const lang: Lang = typeof location === "undefined" ? "en" : readLang();
let dict: Record<string, string> = {};

const FILES: Record<Exclude<Lang, "en">, () => Promise<{ default: Record<string, string> }>> = {
  pl: () => import("./pl.json"),
  da: () => import("./da.json"),
};

export async function loadLang() {
  document.documentElement.lang = lang;
  if (lang === "en") return;
  try {
    dict = (await FILES[lang]()).default;
  } catch {
    document.documentElement.lang = "en"; // the file could not be loaded, so the page stays in English
  }
}

// Keeps the choice, puts it in the address and reloads the page at the same place.
export function setLang(next: Lang) {
  try {
    localStorage.setItem("lang", next);
    sessionStorage.setItem("lang-scroll", String(window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight)));
  } catch { /* storage unavailable */ }
  const url = new URL(location.href);
  if (next === "en") url.searchParams.delete("lang");
  else url.searchParams.set("lang", next);
  history.replaceState(null, "", url);
  location.reload();
}

type Vars = Record<string, string | number>;
const fill = (text: string, vars?: Vars) => (vars ? text.replace(/\{(\w+)\}/g, (all, k) => String(vars[k] ?? all)) : text);

// One text: t("All projects"), or with values: t("Outside {area}", { area }).
export const t = (en: string, vars?: Vars) => fill(dict[en] ?? en, vars);

// A text with a number: tn(3, "{n} module|{n} modules"). Polish has three forms: 1 moduł, 2 moduły, 5 modułów.
export function tn(n: number, en: string) {
  const forms = t(en).split("|");
  const rule = new Intl.PluralRules(document.documentElement.lang).select(n);
  return fill(forms[Math.min(rule === "one" ? 0 : rule === "few" || forms.length < 3 ? 1 : 2, forms.length - 1)], { n });
}

// A text with marked parts: tx("Where I’ve <u>worked</u>.", { u: (s) => <Underline>{s}</Underline> }).
export function tx(en: string, tags: Record<string, (inner: string) => ReactNode>, vars?: Vars): ReactNode {
  // [text, name, inner, text, name, inner, …, text]
  const parts = t(en, vars).split(/<(\w+)>(.*?)<\/\1>/);
  const out: ReactNode[] = [parts[0]];
  for (let i = 1; i < parts.length; i += 3) {
    const marked = tags[parts[i]]?.(parts[i + 1]) ?? parts[i + 1];
    // A full stop or question mark right after the marked words stays on their line.
    const [, end, rest] = /^([.?!,]*)([^]*)$/.exec(parts[i + 2])!;
    out.push(end ? <span key={i} style={{ whiteSpace: "nowrap" }}>{marked}{end}</span> : <Fragment key={i}>{marked}</Fragment>, rest);
  }
  return out;
}

export const dateLocale = { en: "en-GB", pl: "pl-PL", da: "da-DK" }[lang];

// Fields that are not shown, or that the code compares with English words. Pages translate `category` and
// `architecture` themselves, because they also choose labels and icons by them.
export const SKIP = new Set(["id", "icon", "color", "src", "url", "link", "thumb", "repo", "demo", "cv", "email", "linkedin", "github", "areas", "category", "architecture", "plate"]);

// Replaces the texts inside the content of data.ts, before any page is built from it.
export function translateIn(node: unknown): void {
  if (!node || typeof node !== "object") return;
  for (const [key, value] of Object.entries(node)) {
    if (!Array.isArray(node) && SKIP.has(key)) continue;
    if (typeof value === "string") (node as Record<string, unknown>)[key] = dict[value] ?? value;
    else translateIn(value);
  }
}
