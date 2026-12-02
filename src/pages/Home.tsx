import type { ReactNode } from "react";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Mail, MapPin, Download, Copy, Check } from "lucide-react";
import { Github, Linkedin } from "../components/BrandIcons";
import { education, profile, projects, type Project } from "../data";
import ProjectCard from "../components/ProjectCard";
import Reveal from "../components/Reveal";
import Story from "../components/Story";
import Underline from "../components/Underline";
import Orbit from "../components/Orbit";
import ProfileCard from "../components/ProfileCard";
import Career from "../components/Career";

function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="contact-mail"
      onClick={async () => {
        try { await navigator.clipboard.writeText(email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { window.location.href = "mailto:" + email; }
      }}
    >
      {email} {copied ? <><Check size={14} /> Copied</> : <Copy size={14} />}
    </button>
  );
}

function SectionHead({ eyebrow, title, note }: { eyebrow: string; title: ReactNode; note?: string }) {
  const reduce = useReducedMotion();
  return (
    <Reveal className="section-head">
      <motion.span
        className="sh-line"
        aria-hidden="true"
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      />
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {note && <p>{note}</p>}
    </Reveal>
  );
}

const byId = (id: string) => projects.find((p) => p.id === id)!;
const featured = ["self-service", "analytics", "plantify"].map(byId);
const study = ["ml-coursework", "viacalendar", "sep1", "sep2"].map(byId);
const more = ["self-service-docs", "eq-docs", "design", "bestiary"].map(byId);

const FILTERS: [string, string][] = [
  ["all", "All"],
  ["data", "Data & AI"],
  ["automation", "Automation"],
  ["software", "Software"],
  ["docs", "Documentation"],
];

export default function Home({ jump }: { jump: (id: string) => void }) {
  const [filter, setFilter] = useState("all");
  const matches = (p: Project) => filter === "all" || (p.areas ?? []).includes(filter);
  const count = (key: string) => (key === "all" ? projects.length : projects.filter((p) => (p.areas ?? []).includes(key)).length);
  return (
    <>
      <div className="intro-label">
        <span className="status-dot" /> BASED IN DENMARK <span>PORTFOLIO / 2026</span>
      </div>

      <section id="about" className="hero2">
        <div className="hero2-left">
          <Reveal>
            <span className="hero-tag">Data · AI · Enterprise automation</span>
          </Reveal>
          <h1 className="hero2-title">
            <span className="line"><span style={{ ["--i" as string]: 0 }}>Reliable data &amp;</span></span>
            <span className="line"><span style={{ ["--i" as string]: 1 }}>automation solutions<em>.</em></span></span>
          </h1>
          <Reveal delay={0.1}>
            <p className="hero2-intro">
              Developer with three years of enterprise IT behind me as a SQL Server database administrator, now building data and
              automation solutions at Siemens Gamesa · Siemens Energy · Omterra and specialising in Machine Learning and AI Engineering.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="actions">
              <button className="button primary" onClick={() => jump("work")}>
                View projects <ArrowUpRight size={17} />
              </button>
              <button className="button" onClick={() => jump("contact")}>Contact me</button>
              {profile.cv && (
                <a className="button" href={profile.cv} download="Tomasz_Grzeskowiak_CV.pdf">
                  <Download size={16} /> Download CV
                </a>
              )}
            </div>
            <div className="socials">
              {profile.github && <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github /></a>}
              {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin /></a>}
              {profile.email && <a href={"mailto:" + profile.email} aria-label="Email"><Mail size={18} /></a>}
              <span className="socials-note"><MapPin size={12} /> Horsens, Denmark · open to opportunities</span>
            </div>
          </Reveal>
          <Reveal delay={0.2} className="card about-card">
            <span className="eyebrow about-label">01 / ABOUT ME</span>
            <h3>From science and people to <Underline>real systems</Underline></h3>
            <p>
              I started in biotechnology and physiotherapy, then spent three years as a SQL Server database administrator at
              Atos, keeping around 500 production instances healthy. That taught me what reliable systems take. Now I study
              software engineering at VIA, specialising in Machine Learning and AI Engineering, and I care about building things
              that work well for the people who use them.
            </p>
          </Reveal>
          <Reveal className="card edu-card" delay={0.25}>
            <span className="eyebrow about-label">EDUCATION</span>
            <ol className="edu-list">
              {education.map((e) => (
                <li key={e.title}>
                  <span className="edu-period">{e.period}</span>
                  <div>
                    <strong>{e.title}</strong>
                    <p>{e.org}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="hero2-right">
          <ProfileCard />
        </Reveal>
      </section>

      <section id="my-story">
        <SectionHead
          eyebrow="03 / PRESENTATION"
          title={<>My <Underline>story</Underline>.</>}
          note="Nine short chapters: my background, my journey and what drives me."
        />
        <Reveal>
          <Story onFinish={() => jump("work")} />
        </Reveal>
      </section>

      <section id="experience">
        <SectionHead
          eyebrow="04 / EXPERIENCE"
          title={<>Where I’ve <Underline>worked</Underline>.</>}
          note="From enterprise databases to enterprise automation."
        />
        <Career />
      </section>

      <section id="work">
        <SectionHead
          eyebrow="05 / PROJECTS"
          title={<>Things I’ve <Underline>built</Underline>.</>}
          note="Enterprise tools, data and AI, and university systems."
        />
        <Reveal className="filters" >
          <div role="toolbar" aria-label="Highlight projects by area" className="filter-bar">
            {FILTERS.map(([key, label]) => (
              <button key={key} type="button" aria-pressed={filter === key} className={filter === key ? "on" : ""} onClick={() => setFilter(key)}>
                {filter === key && <motion.span layoutId="filter-pill" className="filter-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                <span className="filter-label">{label} <small>{count(key)}</small></span>
              </button>
            ))}
          </div>
        </Reveal>

        <div className="feature-bento">
          {featured.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.06}>
              <ProjectCard p={p} variant={i === 0 ? "large" : "row"} dim={!matches(p)} />
            </Reveal>
          ))}
        </div>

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

        <Reveal>
          <h3 className="group-title">More work <span>Documentation, design and personal</span></h3>
        </Reveal>
        <Reveal className="card docs-row four">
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
      </section>






      <Reveal>
        <section id="contact" className="card contact lavender">
          <div className="contact-glow" aria-hidden="true" />
          <Orbit className="contact-orbit" />
          <div>
            <span className="eyebrow">06 / CONTACT</span>
            <h2>Let’s build <Underline>something</Underline>.</h2>
            <p>Open to work in data, AI and enterprise automation.</p>
            {profile.email && <CopyEmail email={profile.email} />}
          </div>
          <div className="actions">
            {profile.email && (
              <a className="button primary dark" href={"mailto:" + profile.email}><Mail size={16} /> Email</a>
            )}
            {profile.cv && (
              <a className="button" href={profile.cv} download="Tomasz_Grzeskowiak_CV.pdf"><Download size={15} /> CV</a>
            )}
            {profile.linkedin && (
              <a className="button" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={15} /></a>
            )}
            {profile.github && (
              <a className="button" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={15} /></a>
            )}
          </div>
        </section>
      </Reveal>
    </>
  );
}
