import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { tx } from "../i18n";

// A hand-drawn style underline that draws itself when scrolled into view.
export default function Underline({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <span className="underlined">
      {children}
      <svg viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true">
        <motion.path
          d="M3 9 C 45 3, 95 3, 140 7 S 185 11, 197 5"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.65, 0, 0.35, 1] }}
        />
      </svg>
    </span>
  );
}

// A translated heading with its <u>marked</u> words underlined.
export const underlined = (en: string) => tx(en, { u: (words) => <Underline>{words}</Underline> });
