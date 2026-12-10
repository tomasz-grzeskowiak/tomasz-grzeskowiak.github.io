import { ArrowUpRight, ChevronDown } from "lucide-react";
import data from "../certificates.json";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import Underline from "./Underline";

// Certifications & Training: a featured AZ-900 card, totals, then one collapsible card per area.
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
  alsoIncludes?: string[];
};
type Category = { id: string; title: string; subtitle: string; note?: string };

const items = data.items as Item[];
const categories = data.categories as Category[];
const learn = data.summary.microsoftLearn;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const parts = (iso: string) => iso.split("-").map(Number);
const fmt = (iso: string) => {
  const [y, m, d] = parts(iso);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};
// "18 Aug – 7 Sep 2026", or a single date when the range is one day
const range = (dates: string[]) => {
  const s = [...dates].sort();
  const a = s[0], b = s[s.length - 1];
  if (a === b) return fmt(a);
  const [ya, ma, da] = parts(a), [yb] = parts(b);
  return ya === yb ? `${da} ${MONTHS[ma - 1]} – ${fmt(b)}` : `${fmt(a)} – ${fmt(b)}`;
};
const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
const href = (i: Item) => (i.file ? "./" + i.file : i.url ?? "#");
const kind = (t: string) => (t === "curriculum" ? "Curriculum" : "Learning path");
const childNoun = (t: string) => (t === "curriculum" ? ["course", "courses"] : ["module", "modules"]) as [string, string];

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

function Topic({ cat, index }: { cat: Category; index: number }) {
  const inCat = items.filter((i) => i.category === cat.id && !i.featured);
  const parents = inCat.filter((i) => !i.parent);
  const children = inCat.filter((i) => i.parent);
  const pType = parents[0]?.type ?? "learning path";
  const [one, many] = childNoun(pType);
  const summary =
    (pType === "curriculum" ? count(parents.length, "curriculum", "curricula") : count(parents.length, "learning path", "learning paths")) +
    " · " + count(children.length, one, many);

  return (
    <Reveal delay={index * 0.04}>
      <details className="card ct-card">
        <summary>
          <i className="ct-num">{String(index + 1).padStart(2, "0")}</i>
          <div className="ct-title">
            <h3>{cat.title}</h3>
            <p>{cat.subtitle}</p>
          </div>
          <div className="ct-meta">
            <b>{summary}</b>
            <span>{range(inCat.map((i) => i.date))}</span>
          </div>
          <ChevronDown className="ct-chev" size={20} aria-hidden="true" />
        </summary>
        <div className="ct-body">
          {cat.note && <p className="ct-note">{cat.note}</p>}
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
                  {also > 0 && <p className="ct-also">Also covers {count(also, one, many)} listed above.</p>}
                </li>
              );
            })}
          </ol>
        </div>
      </details>
    </Reveal>
  );
}

export default function Certifications() {
  const az = items.find((i) => i.featured)!;
  const hours = Math.floor(learn.trainingMinutes / 60);
  const skillsoft = items.filter((i) => i.provider.startsWith("Siemens")).length;

  return (
    <section id="certifications">
      <SectionHead
        eyebrow="CERTIFICATIONS"
        title={<>Certifications & <Underline>Training</Underline></>}
        note="Every title opens its certificate."
      />

      <Reveal className="card cert-feature">
        <a className="cf-badge" href={az.verifyUrl} target="_blank" rel="noopener noreferrer" aria-label="Verify the AZ-900 badge on Credly">
          <img src={"./" + az.badge} alt="Microsoft Certified: Azure Fundamentals badge" />
        </a>
        <div className="cf-copy">
          <span className="eyebrow">{az.provider} · {parts(az.date)[0]}</span>
          <h3>{az.title}</h3>
          <p>Earned {fmt(az.date)}.</p>
          <div className="actions">
            <a className="button primary" href={az.verifyUrl} target="_blank" rel="noopener noreferrer">
              Verify on Credly <ArrowUpRight size={15} />
            </a>
            <a className="button" href={href(az)} target="_blank" rel="noopener noreferrer">
              View certificate <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
        <a className="cf-thumb" href={href(az)} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
          <img src={href(az)} alt="" loading="lazy" />
        </a>
      </Reveal>

      <Reveal className="stat-strip cert-stats">
        <div><strong>{learn.modules}</strong><span>modules · Microsoft Learn</span></div>
        <div><strong>{learn.learningPaths}</strong><span>learning paths · Microsoft Learn</span></div>
        <div><strong>{hours}+</strong><span>training hours · Microsoft Learn</span></div>
        <div><strong>+{skillsoft}</strong><span>AI/ML courses · Siemens Energy (Skillsoft)</span></div>
      </Reveal>
      <p className="ed-links cert-transcript">
        <a href={learn.transcriptUrl} target="_blank" rel="noopener noreferrer">View full transcript on Microsoft Learn ↗</a>
      </p>

      <div className="ct-list">
        {categories.map((c, i) => (
          <Topic key={c.id} cat={c} index={i} />
        ))}
      </div>
    </section>
  );
}
