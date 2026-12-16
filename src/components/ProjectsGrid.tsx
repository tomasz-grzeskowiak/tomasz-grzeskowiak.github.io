import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "../data";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";

const byId = (id: string) => projects.find((p) => p.id === id)!;
// Visibility order: own projects, then work, then university projects (oldest last).
// My own projects: BrickOps and ReBite first, the two energy projects side by side below, then Bestiary, Plantify and Witch & Whiskers.
const featured = ["brickops", "rebite"].map(byId);
const energy = ["dk-power-watch", "dk-offshore-watch"].map(byId);
const ownMore = ["bestiary", "plantify", "witch-and-whiskers"].map(byId);
const work = ["self-service", "analytics"].map(byId);
const more = ["self-service-docs", "eq-docs", "design"].map(byId);
const study = ["ml-coursework", "viacalendar", "sep2", "sep1"].map(byId);

const FILTERS: [string, string][] = [
  ["all", "All"],
  ["data", "Data & AI"],
  ["automation", "Automation"],
  ["software", "Software"],
  ["docs", "Documentation"],
];

// All projects with area filters, grouped by how prominent they should be.
export default function ProjectsGrid() {
  const [filter, setFilter] = useState("all");
  const matches = (p: Project) => filter === "all" || (p.areas ?? []).includes(filter);
  const count = (key: string) => (key === "all" ? projects.length : projects.filter((p) => (p.areas ?? []).includes(key)).length);
  return (
    <>
      <Reveal className="filters">
        <div role="toolbar" aria-label="Highlight projects by area" className="filter-bar">
          {FILTERS.map(([key, label]) => (
            <button key={key} type="button" aria-pressed={filter === key} className={filter === key ? "on" : ""} onClick={() => setFilter(key)}>
              {filter === key && <motion.span layoutId="filter-pill" className="filter-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
              <span className="filter-label">{label} <small>{count(key)}</small></span>
            </button>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <h3 className="group-title first">My own projects <span>Personal and study, 2026</span></h3>
      </Reveal>
      <div className="feature-bento pair">
        {featured.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.06}>
            <ProjectCard p={p} variant="large" dim={!matches(p)} />
          </Reveal>
        ))}
      </div>
      <div className="feature-bento pair energy-pair">
        {energy.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.06}>
            <ProjectCard p={p} variant="large" dim={!matches(p)} />
          </Reveal>
        ))}
      </div>
      <div className="study-grid own-more">
        {ownMore.map((p, i) => (
          <Reveal key={p.id} delay={(i % 2) * 0.06}>
            <ProjectCard p={p} variant="row" dim={!matches(p)} />
          </Reveal>
        ))}
      </div>

      <Reveal>
        <h3 className="group-title">From work <span>Enterprise tools, data, documentation and design</span></h3>
      </Reveal>
      <div className="study-grid">
        {work.map((p, i) => (
          <Reveal key={p.id} delay={(i % 2) * 0.06}>
            <ProjectCard p={p} variant="row" dim={!matches(p)} />
          </Reveal>
        ))}
      </div>
      <Reveal className="card docs-row more-docs">
        {more.map((p) => (
          <a key={p.id} href={"#/project/" + p.id} className={"doc-item" + (matches(p) ? "" : " dim")}>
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
            <ProjectCard p={p} variant="row" dim={!matches(p)} />
          </Reveal>
        ))}
      </div>
    </>
  );
}
