import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { ArrowRight, ExternalLink, GraduationCap } from "lucide-react";
import { dba, internship, physio } from "../data";
import Reveal from "./Reveal";
import CountUp from "./CountUp";
import { iconFor } from "./icons";
import { t, tx } from "../i18n";

// A year marker on the timeline: pops in when scrolled into view and sticks while its card scrolls past.
function Node({ label, live = false, small = false }: { label: string; live?: boolean; small?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <div className="career-side">
      <motion.span
        className={"career-node" + (live ? " is-now" : "") + (small ? " small" : "")}
        initial={reduce ? false : { scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ type: "spring", stiffness: 320, damping: 18 }}
      >
        {label}
      </motion.span>
    </div>
  );
}

// The name of an employer or a school, linked to its website (in a new tab) when there is one.
export function OrgLink({ name, url, lang }: { name: string; url?: string; lang?: string }) {
  if (!url) return <>{name}</>;
  return (
    <>
      <a className="org-link" href={url} target="_blank" rel="noopener noreferrer">
        {name}
        <ExternalLink size={12} aria-hidden="true" />
      </a>
      {lang && <span className="org-lang"> ({lang})</span>}
    </>
  );
}

type Logo = { src: string; name: string; width: number; height: number; plate?: string };

// Company logos in their own colours, on a light plate in the dark theme. Logos of the earlier company names come after a thin line.
function Logos({ logos, former }: { logos: Logo[]; former?: Logo[] }) {
  const img = (l: Logo) => <img key={l.src} src={`./logos/${l.src}`} alt={t("{name} logo", { name: l.name })} width={l.width} height={l.height} />;
  return (
    <div className="job-logos">
      <span className="job-logo-set">{logos.map(img)}</span>
      {former && <span className="job-logo-set former">{former.map(img)}</span>}
    </div>
  );
}

type Job = { when: string; type: string; title: string; company: string; url?: string; note?: string; place?: string; also?: string; logos?: Logo[]; formerLogos?: Logo[] };

// The same header on every job: when and what kind of work, then the job title, then the employer.
function JobHead({ job, live = false }: { job: Job; live?: boolean }) {
  return (
    <div>
      <span className="eyebrow now-label">
        {live && <><span className="live" /> </>}
        {job.when} · {job.type}
      </span>
      <h3>{job.title}</h3>
      <p className="internship-orgs">
        <OrgLink name={job.company} url={job.url} />
        {job.note && " " + job.note}
        {job.place && " · " + job.place}
      </p>
      {job.logos && <Logos logos={job.logos} former={job.formerLogos} />}
      {job.also && <p className="job-also"><span>{t("Also")}</span> {job.also}</p>}
    </div>
  );
}

// Experience as one timeline: current role, the move back to university, enterprise IT at Atos and physiotherapy before it.
export default function Career() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 65%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 });

  return (
    <div className="career" ref={ref}>
      <div className="career-rail" aria-hidden="true">
        <motion.div className="career-rail-fill" style={{ scaleY: reduce ? 1 : fill }} />
      </div>

      <ol className="career-list">
        {/* Current role */}
        <li className="career-item">
          <Node label={t("Now")} live />
          <Reveal className="card career-card current">
            <div className="career-top">
              <JobHead job={internship} live />
              <a className="button now-link" href={internship.link}>
                {t("See the case study")}{" "}<ArrowRight size={15} />
              </a>
            </div>
            <p className="career-summary">{internship.summary}</p>
            <div className="career-highlights">
              {internship.highlights.map((h, i) => {
                const Icon = iconFor(h.icon);
                return (
                  <Reveal key={h.text} delay={0.08 + i * 0.08} className="career-hl">
                    <span className="case-icon"><Icon size={17} /></span>
                    <span>{h.text}</span>
                  </Reveal>
                );
              })}
            </div>
            <div className="chips">
              {internship.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </Reveal>
        </li>

        {/* Milestone between the two jobs */}
        <li className="career-item milestone">
          <Node label="2024" small />
          <Reveal className="career-milestone">
            <span className="case-icon"><GraduationCap size={17} /></span>
            <span>
              {tx("<b>Back to university in Denmark.</b> BEng Software Engineering at VIA University College, specialising in Machine Learning and AI Engineering.", { b: (w) => <b>{w}</b> })}
            </span>
            <span className="job-logo-set milestone-logo">
              <img src="./logos/via.png" alt={t("{name} logo", { name: "VIA University College" })} width={111} height={36} />
            </span>
          </Reveal>
        </li>

        {/* Atos */}
        <li className="career-item">
          <Node label="2019" />
          <Reveal className="card career-card">
            <div className="career-top">
              <JobHead job={dba} />
            </div>
            <p className="career-summary">{dba.summary}</p>
            <div className="career-stats">
              {dba.stats.map((s) => (
                <div key={s.value}>
                  <strong><CountUp value={s.value} /></strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
            <div className="dba-tasks">
              {dba.tasks.map((t, i) => {
                const Icon = iconFor(t.icon);
                return (
                  <Reveal key={t.title} delay={(i % 3) * 0.06} className="dba-task">
                    <span className="case-icon"><Icon size={17} /></span>
                    <div>
                      <h4>{t.title}</h4>
                      <p>{t.body}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </Reveal>
        </li>

        {/* Physiotherapy: a hospital, two rehabilitation centres and an own practice */}
        <li className="career-item">
          <Node label="2016" />
          <Reveal className="card career-card">
            <div className="career-top">
              <JobHead job={physio} />
            </div>
            <p className="career-summary">{physio.summary}</p>
            <ol className="physio-roles">
              {physio.roles.map((r) => (
                <li key={r.org}>
                  <span className="edu-period">{r.period}</span>
                  <div>
                    <strong>{r.title}</strong>
                    <p className="physio-org"><OrgLink name={r.org} url={r.url} lang={r.lang} /></p>
                    <p>{r.body}</p>
                  </div>
                  {r.logo && (
                    <span className={"job-logo-set physio-logo" + ("plate" in r.logo ? " plate-" + r.logo.plate : "")}>
                      <img src={`./logos/${r.logo.src}`} alt={t("{name} logo", { name: r.logo.name })} width={r.logo.width} height={r.logo.height} />
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </Reveal>
        </li>
      </ol>
    </div>
  );
}
