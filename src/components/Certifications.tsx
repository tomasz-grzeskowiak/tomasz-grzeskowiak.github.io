import { ArrowUpRight, ChevronDown } from "lucide-react";
import data from "../certificates.json";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { underlined } from "./Underline";
import { dateLocale, lang, t, tn, tx } from "../i18n";

// Certifications & Training: a featured AZ-900 card, two smaller featured cards, totals, then one collapsible card per area.
// Everything is rendered from src/certificates.json; each title opens its certificate in a new tab.

type Item = {
  id: string;
  title: string;
  provider: string;
  type: string;
  date: string;
  category: string | null;
  parent: string | null;
  file: string | null;
  url?: string;
  featured?: boolean;
  badge?: string;
  verifyUrl?: string;
  note?: string;
  applied?: string;
  alsoIncludes?: string[];
};
// In a note, <a>, <b> and <c> mark project names; `links` lists the projects they open, in the same order.
type Category = { id: string; title: string; subtitle: string; note?: string; links?: string[] };

const items = data.items as Item[];
const categories = data.categories as Category[];
const learn = data.summary.microsoftLearn;

const MONTHS = Array.from({ length: 12 }, (_, m) => new Intl.DateTimeFormat(dateLocale, { day: "numeric", month: "short" }).formatToParts(new Date(2024, m, 1)).find((p) => p.type === "month")!.value.slice(0, lang === "en" ? 3 : undefined));
const DOT = lang === "da" ? "." : ""; // Danish writes "18. aug. 2026"
const parts = (iso: string) => iso.split("-").map(Number);
const fmt = (iso: string) => {
  const [y, m, d] = parts(iso);
  return `${d}${DOT} ${MONTHS[m - 1]} ${y}`;
};
// "18 Aug – 7 Sep 2026", or a single date when the range is one day
const range = (dates: string[]) => {
  const s = [...dates].sort();
  const a = s[0], b = s[s.length - 1];
  if (a === b) return fmt(a);
  const [ya, ma, da] = parts(a), [yb] = parts(b);
  return ya === yb ? `${da}${DOT} ${MONTHS[ma - 1]} – ${fmt(b)}` : `${fmt(a)} – ${fmt(b)}`;
};
const href = (i: Item) => (i.file ? "./" + i.file : i.url ?? "#");
const kind = (type: string) => (type === "curriculum" ? t("Curriculum") : t("Learning path"));
const childCount = (type: string, n: number) => (type === "curriculum" ? tn(n, "{n} course|{n} courses") : tn(n, "{n} module|{n} modules"));

// The last word and the arrow stay together, so the arrow never wraps onto a line of its own.
function CertLink({ item }: { item: Item }) {
  const cut = item.title.lastIndexOf(" ");
  return (
    <a href={href(item)} target="_blank" rel="noopener noreferrer">
      {item.title.slice(0, cut + 1)}
      <span className="ct-nowrap">
        {item.title.slice(cut + 1)}
        <ArrowUpRight size={14} aria-hidden="true" />
      </span>
    </a>
  );
}

function Note({ cat }: { cat: Category }) {
  const link = (n: number) => (name: string) => <a href={"#/project/" + cat.links?.[n]}>{name}</a>;
  return <p className="ct-note">{tx(cat.note!, { a: link(0), b: link(1), c: link(2) })}</p>;
}

function Topic({ cat, index }: { cat: Category; index: number }) {
  const inCat = items.filter((i) => i.category === cat.id && !i.featured);
  const parents = inCat.filter((i) => !i.parent);
  const children = inCat.filter((i) => i.parent);
  const pType = parents[0]?.type ?? "learning path";
  const summary =
    (pType === "curriculum" ? tn(parents.length, "{n} curriculum|{n} curricula") : tn(parents.length, "{n} learning path|{n} learning paths")) +
    " · " + childCount(pType, children.length);

  return (
    <Reveal delay={index * 0.04}>
      <details className="card ct-card">
        <summary>
          <i className="ct-num">{String(index + 1).padStart(2, "0")}</i>
          <div className="ct-title">
            <h3>{t(cat.title)}</h3>
            <p>{t(cat.subtitle)}</p>
          </div>
          <div className="ct-meta">
            <b>{summary}</b>
            <span>{range(inCat.map((i) => i.date))}</span>
          </div>
          <ChevronDown className="ct-chev" size={20} aria-hidden="true" />
        </summary>
        <div className="ct-body">
          {cat.note && <Note cat={cat} />}
          <ol className="ct-paths">
            {parents.map((p) => {
              const kids = children.filter((c) => c.parent === p.id);
              const also = p.alsoIncludes?.length ?? 0;
              return (
                <li key={p.id}>
                  <span className="ct-kind">{kind(p.type)}</span>
                  <div className="ct-row ct-parent">
                    <CertLink item={p} />
                    <span className="ct-date">{fmt(p.date)}</span>
                  </div>
                  {kids.length > 0 && (
                    <ul className="ct-mods">
                      {kids.map((k) => (
                        <li key={k.id} className="ct-row">
                          <CertLink item={k} />
                          <span className="ct-date">{fmt(k.date)}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {also > 0 && <p className="ct-also">{t("Also covers {what} listed above.", { what: childCount(pType, also) })}</p>}
                </li>
              );
            })}
          </ol>
        </div>
      </details>
    </Reveal>
  );
}

// A smaller featured card: the text on the left, the certificate itself on the right.
function Featured({ item, delay }: { item: Item; delay: number }) {
  return (
    <Reveal delay={delay} className="card cert-feature cert-feature-sm">
      <div className="cf-copy">
        <span className="eyebrow">{item.provider} · {parts(item.date)[0]}</span>
        <h3>{t(item.title)}</h3>
        <p>{item.note ? t(item.note) : t("Earned {date}.", { date: fmt(item.date) })}</p>
        {item.applied && <p className="cf-applied">{t(item.applied)}</p>}
        <div className="actions">
          {item.verifyUrl && (
            <a className="button primary" href={item.verifyUrl} target="_blank" rel="noopener noreferrer">
              {t("Verify on Microsoft Learn")}{" "}<ArrowUpRight size={15} />
            </a>
          )}
          <a className="button" href={href(item)} target="_blank" rel="noopener noreferrer">
            {t("View certificate")}{" "}<ArrowUpRight size={15} />
          </a>
        </div>
      </div>
      <a className="cf-thumb" href={href(item)} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
        <img src={href(item)} alt="" loading="lazy" />
      </a>
    </Reveal>
  );
}

export default function Certifications() {
  const [az, ...others] = items.filter((i) => i.featured);
  const hours = Math.floor(learn.trainingMinutes / 60);
  const skillsoft = items.filter((i) => i.provider.startsWith("Siemens")).length;

  return (
    <section id="certifications">
      <SectionHead
        eyebrow={t("CERTIFICATIONS")}
        title={underlined("Certifications & <u>Training</u>")}
        note={t("Every title opens its certificate.")}
      />

      <Reveal className="card cert-feature">
        <a className="cf-badge" href={az.verifyUrl} target="_blank" rel="noopener noreferrer" aria-label={t("Verify the AZ-900 badge on Credly")}>
          <img src={"./" + az.badge} alt={t("Microsoft Certified: Azure Fundamentals badge")} />
        </a>
        <div className="cf-copy">
          <span className="eyebrow">{az.provider} · {parts(az.date)[0]}</span>
          <h3>{az.title}</h3>
          <p>{t("Earned {date}.", { date: fmt(az.date) })}</p>
          {az.applied && <p className="cf-applied">{t(az.applied)}</p>}
          <div className="actions">
            <a className="button primary" href={az.verifyUrl} target="_blank" rel="noopener noreferrer">
              {t("Verify on Credly")}{" "}<ArrowUpRight size={15} />
            </a>
            <a className="button" href={href(az)} target="_blank" rel="noopener noreferrer">
              {t("View certificate")}{" "}<ArrowUpRight size={15} />
            </a>
          </div>
        </div>
        <a className="cf-thumb" href={href(az)} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
          <img src={href(az)} alt="" loading="lazy" />
        </a>
      </Reveal>

      <div className="two-grid cert-pair">
        {others.map((i, n) => (
          <Featured key={i.id} item={i} delay={n * 0.06} />
        ))}
      </div>

      <Reveal className="stat-strip cert-stats">
        <div><strong>{learn.modules}</strong><span>{t("modules · Microsoft Learn")}</span></div>
        <div><strong>{learn.learningPaths}</strong><span>{t("learning paths · Microsoft Learn")}</span></div>
        <div><strong>{hours}+</strong><span>{t("training hours · Microsoft Learn")}</span></div>
        <div><strong>+{skillsoft}</strong><span>{t("AI/ML courses · Siemens Energy (Skillsoft)")}</span></div>
      </Reveal>
      <p className="ed-links cert-transcript">
        <a href={learn.transcriptUrl} target="_blank" rel="noopener noreferrer">{t("View full transcript on Microsoft Learn ↗")}</a>
      </p>

      <div className="ct-list">
        {categories.map((c, i) => (
          <Topic key={c.id} cat={c} index={i} />
        ))}
      </div>
    </section>
  );
}
