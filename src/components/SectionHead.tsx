import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import Reveal from "./Reveal";

// Numbered section header: eyebrow, title, optional note; the accent line grows in.
export default function SectionHead({ eyebrow, title, note }: { eyebrow: string; title: ReactNode; note?: string }) {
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
