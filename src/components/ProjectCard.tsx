import { ArrowUpRight, Lock } from "lucide-react";
import type { MouseEvent } from "react";
import type { Project } from "../data";
import Art from "./Art";
import { t } from "../i18n";

// Moves a soft spotlight under the cursor.
export function spotlight(e: MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export default function ProjectCard({ p, large = false, variant, dim = false }: { p: Project; large?: boolean; variant?: "large" | "row"; dim?: boolean }) {
  const v = variant ?? (large ? "large" : undefined);
  return (
    <a className={`project card ${p.color}${v ? " " + v : ""}${p.thumb ? " has-thumb" : ""}${dim ? " dim" : ""}`} href={"#/project/" + p.id} onMouseMove={spotlight}>
      <div className="project-copy">
        <span className="eyebrow">{t(p.category)}</span>
        <h3>{p.title}</h3>
        <p>{p.description}</p>
        <div className="tags">
          {p.tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <span className="read-more">
          {p.privateCase ? <><Lock size={13} />{" "}{t("Anonymised case study")}</> : <>{t("View case study")}</>}
        </span>
      </div>
      {p.thumb ? (
        <div className="thumb"><img src={`./${p.thumb}`} alt="" loading="lazy" /></div>
      ) : (
        <Art kind={p.icon} />
      )}
      {p.badge && <span className="badge"><span className="badge-dot" />{p.badge}</span>}
      <span className="corner"><ArrowUpRight size={18} /></span>
      {p.draft && <span className="draft">{t("Preview · details pending")}</span>}
    </a>
  );
}
