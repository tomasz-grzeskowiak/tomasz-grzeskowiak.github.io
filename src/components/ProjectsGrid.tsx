import { useState, type ReactNode } from "react";
import { LayoutGroup, MotionConfig, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "../data";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";

const byId = (id: string) => projects.find((p) => p.id === id)!;
// Visibility order: own projects, then work, then university projects (oldest last).
// My own projects: the SQL Server lab and ReBite first, then BrickOps with its handbook, the two energy projects, and Query Clinic, 404: Dinner not found, So, What’s the Plan?, Bestiary, Plantify and Witch & Whiskers.
const featured = ["sql-reliability-lab", "rebite"].map(byId);
const brick = ["brickops", "brickops-handbook"].map(byId); // always side by side
const energy = ["dk-power-watch", "dk-offshore-watch"].map(byId);
const ownMore = ["query-clinic", "dinner-not-found", "so-whats-the-plan", "bestiary", "plantify", "witch-and-whiskers"].map(byId);
const work = ["self-service", "analytics"].map(byId);
const more = ["self-service-docs", "eq-docs", "design"].map(byId);
const study = ["ml-coursework", "viacalendar", "sep2", "sep1"].map(byId);
// The same order in one list, for when a filter is on
const ordered = [...featured, ...brick, ...energy, ...ownMore, ...work, ...more, ...study];

const FILTERS: [string, string][] = [
  ["all", "All"],
  ["data", "Data & AI"],
  ["automation", "Automation"],
  ["software", "Software"],
  ["docs", "Documentation"],
];

// In two columns the BrickOps pair must start in the left one: if it would not, its neighbour moves in front of it (or behind it at the end of the list).
function keepPair(list: Project[]) {
  const i = list.indexOf(brick[0]);
  if (i % 2 !== 1) return list;
  const rest = list.filter((p) => !brick.includes(p));
  const at = i < rest.length ? i + 1 : i - 1;
  return [...rest.slice(0, at), ...brick, ...rest.slice(at)];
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
  const found = keepPair(ordered.filter(matches));
  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup>
        <Reveal className="filters">
          <div role="toolbar" aria-label="Filter projects by area" className="filter-bar">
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
            <h3 className="group-title first">{label} <span>{found.length} projects</span></h3>
            <Rows key="found" list={found} />
            <h3 className="group-title">Other projects <span>Outside {label}</span></h3>
            <Rows key="rest" list={keepPair(ordered.filter((p) => !matches(p)))} dim />
          </>
        ) : (
          <>
            <Reveal>
              <h3 className="group-title first">My own projects <span>Personal and study, 2026</span></h3>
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
              <h3 className="group-title">From work <span>Enterprise tools, data, documentation and design</span></h3>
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
                    <span className="eyebrow">{p.category}</span>
                    <strong>{p.title}</strong>
                    <p>{p.description}</p>
                  </div>
                  <ArrowUpRight size={16} className="doc-arrow" />
                </a>
              ))}
            </Reveal>
    
            <Reveal>
              <h3 className="group-title">Study projects <span>2024 — 2026</span></h3>
            </Reveal>
            <div className="study-grid">
              {study.map((p, i) => (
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
