import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Globe, Link2, Lock, Target, Lightbulb, UserRound, Flag, GraduationCap, Hammer } from "lucide-react";
import { Github } from "../components/BrandIcons";
import { deepDives, galleries, projects, studies, type Project } from "../data";
import SystemDiagram from "../components/SystemDiagram";
import { iconFor } from "../components/icons";
import Art from "../components/Art";
import Reveal from "../components/Reveal";
import { archIcon } from "../components/icons";

// Copies the project's share link (/p/<id>/), which shows the project's own title and picture in link previews.
function ShareLink({ id }: { id: string }) {
  const [copied, setCopied] = useState(false);
  const url = new URL(`p/${id}/`, location.href.split("#")[0]).href;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this link:", url);
    }
  };
  return (
    <button type="button" className="button repo-link share-link" onClick={copy} title={url}>
      {copied ? <Check size={15} /> : <Link2 size={15} />}
      <span aria-live="polite">{copied ? "Link copied" : "Copy link to share"}</span>
    </button>
  );
}

export default function ProjectPage({ p }: { p: Project }) {
  const s = studies[p.id];
  const g = galleries[p.id];
  const dd = deepDives[p.id];
  const i = projects.indexOf(p);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const related = p.related && projects.find((x) => x.id === p.related!.id);
  const cards = [
    { h: "The challenge", b: s.challenge, I: Target },
    { h: "The solution", b: s.solution, I: Lightbulb },
    { h: "My contribution", b: s.contribution, I: UserRound, wide: true },
    { h: "Outcome", b: s.outcome, I: Flag },
    { h: "Key learnings", b: s.learning, I: GraduationCap },
  ];

  return (
    <>
      <a className="back" href="#/projects"><ArrowLeft size={17} /> All projects</a>

      <Reveal className={"card detail " + p.color}>
        <div>
          <span className="eyebrow">{p.category}</span>
          <h1>{p.title}</h1>
          <p>{p.description}</p>
          <div className="tags">
            {p.tags.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          {p.role && <p className="role"><UserRound size={15} /> {p.role}</p>}
          <div className="repo-links">
              {p.demo && (
                <a className="button primary repo-link" href={p.demo} target="_blank" rel="noopener noreferrer">
                  <Globe /> Open the live demo <ArrowUpRight size={15} />
                </a>
              )}
              {p.repo && (
                <a className={"button repo-link" + (p.demo ? "" : " primary")} href={p.repo} target="_blank" rel="noopener noreferrer">
                  <Github /> View the code on GitHub <ArrowUpRight size={15} />
                </a>
              )}
              <ShareLink id={p.id} />
            </div>
        </div>
        {p.thumb ? (
          <div className="detail-cover"><img src={`./${p.thumb}`} alt="" /></div>
        ) : (
          <Art kind={p.icon} />
        )}
      </Reveal>

      <Reveal className="facts">
        {[
          ["Type", p.category.split(" · ")[0]],
          ["Year", (p.category.match(/20\d\d/) || ["—"])[0]],
          ["Team", /Group/.test(p.category) ? "Group project" : /Pair/.test(p.category) ? "Pair project" : /Individual/.test(p.category) ? "Individual" : "—"],
          ["Role", (p.role || "Team member").replace(/\.$/, "")],
          ["Stack", p.tags.slice(0, 3).join(", ")],
        ].filter(([, v]) => v && v !== "—").map(([k, v]) => (
          <div key={k} className="fact"><span>{k}</span><strong>{v}</strong></div>
        ))}
      </Reveal>

      {p.wip && (
        <Reveal className="notice">
          <Hammer size={16} />
          <span><strong>Work in progress.</strong> {p.wip}</span>
        </Reveal>
      )}

      {p.related && related && (
        <Reveal className="notice related">
          <Link2 size={16} />
          <span>{p.related.text} <a href={"#/project/" + related.id}>{related.title}</a></span>
        </Reveal>
      )}

      {p.privateCase && (
        <Reveal className="notice">
          <Lock size={16} />
          Anonymised case study. Illustrations are conceptual; no internal code, screenshots, data or configuration are included.
        </Reveal>
      )}

      <Reveal className="card detail-body">
        <span className="eyebrow">OVERVIEW</span>
        <h2>Project overview</h2>
        {p.details.split("\n\n").map((para, i) => (
          <p key={i} className="lead">{para}</p>
        ))}
      </Reveal>

      {g && (
        <Reveal className="card gallery-card">
          <span className="eyebrow">{g.eyebrow ?? "INSIDE THE APP"}</span>
          <h2>{g.title ?? "Screenshots"}</h2>
          <p className="small">{g.note}</p>
          <div className="gallery">
            {g.shots.map((sh) => (
              <figure key={sh.src} className={(sh.wide ? "wide" : "") + (sh.tall ? " tall" : "") + (sh.chart ? " chart" : "")}>
                {sh.video ? (
                  <video src={`./shots/${sh.src}.mp4`} poster={`./shots/${sh.src}-poster.webp`} muted loop autoPlay playsInline aria-label={sh.caption} />
                ) : (
                  <a href={`./shots/${sh.src}.webp`} target="_blank" rel="noopener noreferrer">
                    <picture>
                      {sh.anim && <source srcSet={`./shots/${sh.src}-still.webp`} media="(prefers-reduced-motion: reduce)" />}
                      <img src={`./shots/${sh.src}.webp`} alt={sh.caption} loading="lazy" />
                    </picture>
                  </a>
                )}
                <figcaption>{sh.caption}</figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      )}

      {dd && (
        <>
          <Reveal className="card arch-card">
            <span className="eyebrow">SYSTEM</span>
            <h2>How it fits together</h2>
            <SystemDiagram diagram={dd.diagram} color={p.color} />
            <p className="small">{dd.source ?? "Simplified view of the delivered system, based on the project report."}</p>
          </Reveal>

          <Reveal className="card dd-card">
            <span className="eyebrow">THE PRODUCT</span>
            <h2>What it does</h2>
            <div className="feature-list">
              {dd.features.map((f) => {
                const I = iconFor(f.icon);
                return (
                  <div key={f.title} className="feature">
                    <span className="case-icon"><I size={18} /></span>
                    <div>
                      <h3>{f.title}</h3>
                      <p>{f.body}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal className="card dd-card">
            <span className="eyebrow">UNDER THE HOOD</span>
            <h2>Engineering highlights</h2>
            <ol className="eng-list">
              {dd.engineering.map((e, k) => (
                <li key={e.title}>
                  <span className="eng-num">{String(k + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{e.title} {e.mine && <span className="mine">My part</span>}</h3>
                    <p>{e.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            {dd.testing && (
              <p className="testing"><strong>Testing.</strong> {dd.testing}</p>
            )}
          </Reveal>
        </>
      )}

      <div className="case-grid">
        {cards.map(({ h, b, I, wide }, k) => (
          <Reveal key={h} delay={k * 0.05} className={"card case" + (wide ? " wide " + p.color : "")}>
            <span className="case-icon"><I size={18} /></span>
            <h3>{h}</h3>
            <p>{b}</p>
          </Reveal>
        ))}
      </div>

      {!dd && (
      <Reveal className="card arch-card">
        <span className="eyebrow">ARCHITECTURE</span>
        <h2>At a glance</h2>
        <ol className="architecture">
          {s.architecture.map((node, k) => {
            const Icon = archIcon(node);
            return (
              <li key={node} className="arch-step">
                <span className="arch-node">
                  <span className="arch-icon"><Icon size={20} strokeWidth={1.6} /></span>
                  <span className="arch-index">{String(k + 1).padStart(2, "0")}</span>
                  <span className="arch-label">{node}</span>
                </span>
                {k < s.architecture.length - 1 && <ArrowRight className="arch-arrow" size={16} />}
              </li>
            );
          })}
        </ol>
        <p className="small">
          {p.privateCase ? "Conceptual architecture only." : "Simplified conceptual architecture; team work is credited separately."}
        </p>
      </Reveal>
      )}

      <nav className="pager" aria-label="More projects">
        <a href={"#/project/" + prev.id} className={"card pager-card " + prev.color}>
          {prev.thumb && <img src={`./${prev.thumb}`} alt="" loading="lazy" />}
          <div>
            <span className="eyebrow"><ArrowLeft size={12} /> Previous</span>
            <strong>{prev.title}</strong>
          </div>
        </a>
        <a href={"#/project/" + next.id} className={"card pager-card right " + next.color}>
          <div>
            <span className="eyebrow">Next <ArrowRight size={12} /></span>
            <strong>{next.title}</strong>
          </div>
          {next.thumb && <img src={`./${next.thumb}`} alt="" loading="lazy" />}
        </a>
      </nav>
    </>
  );
}
