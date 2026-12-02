import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { ArrowRight, GraduationCap } from "lucide-react";
import { dba, internship } from "../data";
import Reveal from "./Reveal";
import CountUp from "./CountUp";
import { iconFor } from "./icons";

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

// Experience as one timeline: current role, the move back to university, and enterprise IT at Atos.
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
          <Node label="Now" live />
          <Reveal className="card career-card current">
            <div className="career-top">
              <div>
                <span className="eyebrow now-label"><span className="live" /> 2026 · INTERNSHIP</span>
                <h3>{internship.title}</h3>
                <p className="internship-orgs">{internship.org}</p>
              </div>
              <a className="button now-link" href={internship.link}>
                See the case study <ArrowRight size={15} />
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
              <b>Back to university in Denmark.</b> BEng Software Engineering at VIA University College, specialising in
              Machine Learning and AI Engineering.
            </span>
          </Reveal>
        </li>

        {/* Atos */}
        <li className="career-item">
          <Node label="2019" />
          <Reveal className="card career-card">
            <div className="career-top">
              <div>
                <span className="eyebrow now-label">2019 — 2022 · {dba.org.toUpperCase()}</span>
                <h3>{dba.title}</h3>
                <p className="internship-orgs">{dba.meta}</p>
              </div>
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
      </ol>
    </div>
  );
}
