import { useState, type ReactNode } from "react";
import { LayoutGroup, MotionConfig, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "../data";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import { t, tn } from "../i18n";

const byId = (id: string) => projects.find((p) => p.id === id)!;
// Visibility order: own projects, then work, then university projects (oldest last), and the games at the end.
// My own projects: the two SQL projects, BrickOps with its handbook, and the two energy projects. The smaller cards hold the other sites, the app and the study project.
const featured = ["sql-reliability-lab", "query-clinic"].map(byId); // always side by side
const brick = ["brickops", "brickops-handbook"].map(byId); // always side by side
const energy = ["dk-power-watch", "dk-offshore-watch"].map(byId); // always side by side
const ownMore = ["so-whats-the-plan", "dinner-not-found", "rebite", "bestiary", "plantify"].map(byId);
const work = ["self-service", "analytics"].map(byId);
const more = ["self-service-docs", "eq-docs", "design"].map(byId);
const study = ["ml-coursework", "viacalendar", "sep2", "sep1"].map(byId);
const games = ["slava", "witch-and-whiskers"].map(byId);
// The same order in one list, for when a filter is on
const ordered = [...featured, ...brick, ...energy, ...ownMore, ...work, ...more, ...study, ...games];

const FILTERS: [string, string][] = [
  ["all", t("All")],
  ["data", t("Data & AI")],
  ["automation", t("Automation")],
  ["software", t("Software")],
  ["docs", t("Documentation")],
  ["games", t("Games")],
];

// In two columns a pair (SQL, BrickOps, energy) must start in the left one. If it would not, the next single project moves in front of it, or the last one goes to the end.
function keepPairs(list: Project[]) {
  const pairs = [featured, brick, energy].filter((pair) => pair.every((p) => list.includes(p)));
  const rest = list.filter((p) => !pairs.some((pair) => pair[1] === p));
  const out: Project[] = [];
  let last: Project | undefined;
  while (rest.length) {
    const p = rest.shift()!;
    const pair = pairs.find((pair) => pair[0] === p);
    if (pair && out.length % 2) {
      const single = rest.findIndex((q) => !pairs.some((other) => other[0] === q));
      if (single >= 0) out.push(...rest.splice(single, 1));
      else last = out.pop();
    }
    out.push(...(pair ?? [p]));
  }
  return last ? [...out, last] : out;
}

// Glides a project from its old place on the page to its new one when the filter changes.
function Move({ id, className = "", children }: { id: string; className?: string; children: ReactNode }) {
  return (
    <motion.div layout="position" layoutId={`project-${id}`} className={`move ${className}`} transition={{ type: "spring", stiffness: 260, damping: 32 }}>
      {children}
    </motion.div>
  );
}

// One even grid; an odd last project takes the full width.
function Rows({ list, dim }: { list: Project[]; dim?: boolean }) {
  return (
    <div className="study-grid">
      {list.map((p, i) => (
        <Move key={p.id} id={p.id} className={i === list.length - 1 && list.length % 2 ? "full" : ""}>
          <ProjectCard p={p} variant="row" dim={dim} />
        </Move>
      ))}
    </div>
  );
}

// All projects, grouped by how prominent they should be. With a filter on, the matching ones come first and the rest follow, faded.
export default function ProjectsGrid() {
  const [filter, setFilter] = useState("all");
  const matches = (p: Project) => filter === "all" || (p.areas ?? []).includes(filter);
  const count = (key: string) => (key === "all" ? projects.length : projects.filter((p) => (p.areas ?? []).includes(key)).length);
  const label = FILTERS.find(([key]) => key === filter)![1];
  const found = keepPairs(ordered.filter(matches));
  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup>
        <Reveal className="filters">
          <div role="toolbar" aria-label={t("Filter projects by area")} className="filter-bar">
            {FILTERS.map(([key, label]) => (
              <button key={key} type="button" aria-pressed={filter === key} className={filter === key ? "on" : ""} onClick={() => setFilter(key)}>
                {filter === key && <motion.span layoutId="filter-pill" className="filter-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                <span className="filter-label">{label} <small>{count(key)}</small></span>
              </button>
            ))}
          </div>
        </Reveal>

        {filter !== "all" ? (
          <>
            <h3 className="group-title first">{label} <span>{tn(found.length, "{n} project|{n} projects")}</span></h3>
            <Rows key="found" list={found} />
            <h3 className="group-title">{t("Other projects")} <span>{t("Outside {area}", { area: label })}</span></h3>
            <Rows key="rest" list={keepPairs(ordered.filter((p) => !matches(p)))} dim />
          </>
        ) : (
          <>
            <Reveal>
              <h3 className="group-title first">{t("My own projects")} <span>{t("Personal and study, 2026")}</span></h3>
            </Reveal>
            <div className="feature-bento pair">
              {featured.map((p, i) => (
                <Reveal key={p.id} delay={i * 0.06}>
                  <Move id={p.id}><ProjectCard p={p} variant="large" /></Move>
                </Reveal>
              ))}
            </div>
            <div className="feature-bento pair next-pair">
              {brick.map((p, i) => (
                <Reveal key={p.id} delay={i * 0.06}>
                  <Move id={p.id}><ProjectCard p={p} variant="large" /></Move>
                </Reveal>
              ))}
            </div>
            <div className="feature-bento pair next-pair">
              {energy.map((p, i) => (
                <Reveal key={p.id} delay={i * 0.06}>
                  <Move id={p.id}><ProjectCard p={p} variant="large" /></Move>
                </Reveal>
              ))}
            </div>
            <div className="study-grid own-more">
              {ownMore.map((p, i) => (
                <Reveal key={p.id} delay={(i % 2) * 0.06}>
                  <Move id={p.id}><ProjectCard p={p} variant="row" /></Move>
                </Reveal>
              ))}
            </div>
    
            <Reveal>
              <h3 className="group-title">{t("From work")} <span>{t("Enterprise tools, data, documentation and design")}</span></h3>
            </Reveal>
            <div className="study-grid">
              {work.map((p, i) => (
                <Reveal key={p.id} delay={(i % 2) * 0.06}>
                  <Move id={p.id}><ProjectCard p={p} variant="row" /></Move>
                </Reveal>
              ))}
            </div>
            <Reveal className="card docs-row more-docs">
              {more.map((p) => (
                <a key={p.id} href={"#/project/" + p.id} className={"doc-item"}>
                  {p.thumb && <img src={`./${p.thumb}`} alt="" loading="lazy" />}
                  <div>
                    <span className="eyebrow">{t(p.category)}</span>
                    <strong>{p.title}</strong>
                    <p>{p.description}</p>
                  </div>
                  <ArrowUpRight size={16} className="doc-arrow" />
                </a>
              ))}
            </Reveal>
    
            <Reveal>
              <h3 className="group-title">{t("Study projects")} <span>2024 — 2026</span></h3>
            </Reveal>
            <div className="study-grid">
              {study.map((p, i) => (
                <Reveal key={p.id} delay={(i % 2) * 0.06}>
                  <Move id={p.id}><ProjectCard p={p} variant="row" /></Move>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <h3 className="group-title">{t("Games")} <span>{t("Personal, 2026, playable in the browser")}</span></h3>
            </Reveal>
            <div className="study-grid own-more">
              {games.map((p, i) => (
                <Reveal key={p.id} delay={(i % 2) * 0.06}>
                  <Move id={p.id}><ProjectCard p={p} variant="row" /></Move>
                </Reveal>
              ))}
            </div>
          </>
        )}
      </LayoutGroup>
    </MotionConfig>
  );
}
