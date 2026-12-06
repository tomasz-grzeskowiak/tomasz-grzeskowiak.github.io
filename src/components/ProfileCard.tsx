import { useRef, type MouseEvent } from "react";
import Underline from "./Underline";
import { skills } from "../data";
import { iconFor } from "./icons";

const focus = ["Data and data analytics", "AI and machine learning", "Enterprise automation"];

// Profile card: a phthalo banner with the photo overlapping it, name, roles, technologies and focus areas.
export default function ProfileCard() {
  const ref = useRef<HTMLDivElement>(null);
  const still = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  // Subtle 3D tilt and a soft light that follow the cursor.
  const move = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || still) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--rx", `${(-y * 4).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(x * 5).toFixed(2)}deg`);
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  const leave = () => {
    ref.current?.style.setProperty("--rx", "0deg");
    ref.current?.style.setProperty("--ry", "0deg");
  };
  let n = 0;

  return (
    <div className="profile-card card" ref={ref} onMouseMove={move} onMouseLeave={leave}>
      <div className="profile-banner" aria-hidden="true">
        <span className="pb-tag">DATA · AI · AUTOMATION</span>
      </div>
      <div className="profile-photo">
        <img src="./portrait.webp" alt="Tomasz Grześkowiak" />
        <span className="profile-status" title="Open to opportunities"><span /></span>
      </div>
      <h3 className="profile-name"><Underline>Tomasz Grześkowiak</Underline></h3>
      <p className="profile-roles">
        <b>Digitalization Developer</b>
        <br />
        <span className="profile-org">Siemens Gamesa · Siemens Energy · Omterra</span>
      </p>
      <div id="skills" className="profile-skills">
        <span className="eyebrow">SKILLS</span>
        {skills.map(([label, icon, items]) => {
          const Icon = iconFor(icon);
          return (
            <div key={label} className="ps-group">
              <span className="ps-label"><Icon size={13} /> {label}</span>
              <div className="chips">
                {items.map((s) => (
                  <span key={s} className="chip-in" style={{ ["--i" as string]: n++ }}>{s}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <div className="profile-focus">
        <span className="eyebrow">FOCUS</span>
        <ul>
          {focus.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
