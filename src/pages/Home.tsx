import { ArrowRight, ArrowUpRight, Briefcase, Download, GraduationCap, Hammer, Mail, MapPin, Play } from "lucide-react";
import { Github, Linkedin } from "../components/BrandIcons";
import { profile, projects, stats, traits } from "../data";
import Reveal from "../components/Reveal";
import Underline from "../components/Underline";
import ProfileCard from "../components/ProfileCard";
import SectionHead from "../components/SectionHead";
import CountUp from "../components/CountUp";
import { iconFor } from "../components/icons";

const covers = ["dkpower", "bestiary", "plantify"];
// What I am doing right now: fills the hero next to the profile card.
const now = [
  { icon: Briefcase, label: "Working", title: "Digitalization Developer", text: "Siemens Gamesa · Siemens Energy · Omterra", href: "#/experience" },
  { icon: Hammer, label: "Building", title: "Danish Power Watch", text: "Live forecast of tomorrow’s greenest hours in Denmark", href: "#/project/dk-power-watch" },
  { icon: GraduationCap, label: "Studying", title: "BEng Software Engineering", text: "VIA University College · ML and AI Engineering", href: "#/experience" },
];
const timeline = [
  ["2026", "Digitalization Developer", "Siemens Gamesa"],
  ["2024", "Software Engineering", "VIA University College"],
  ["2019", "SQL Server DBA", "Atos"],
];

// Home: who I am, what I can do, how I work, and the way to the other pages.
export default function Home({ jump }: { jump: (id: string) => void }) {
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
              <a className="button primary" href="#/projects">
                View projects <ArrowUpRight size={17} />
              </a>
              {profile.cv && (
                <a className="button" href={profile.cv} download="Tomasz_Grzeskowiak_CV.pdf">
                  <Download size={16} /> Download CV
                </a>
              )}
              <button className="button" onClick={() => jump("contact")}>Contact me</button>
            </div>
            <div className="socials">
              {profile.github && <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github /></a>}
              {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin /></a>}
              {profile.email && <a href={"mailto:" + profile.email} aria-label="Email"><Mail size={18} /></a>}
              <span className="socials-note"><MapPin size={12} /> Horsens, Denmark · open to opportunities</span>
            </div>
          </Reveal>
          <Reveal delay={0.2} className="card about-card">
            <span className="eyebrow about-label">ABOUT ME</span>
            <h3>From science and people to <Underline>real systems</Underline></h3>
            <p>
              Biotechnology, then physiotherapy, then three years keeping around 500 SQL Server instances healthy at Atos. Now
              software engineering, machine learning and enterprise automation.
            </p>
          </Reveal>
          <Reveal delay={0.25} className="card now-box">
            <span className="eyebrow about-label"><span className="status-dot" /> RIGHT NOW</span>
            <ul>
              {now.map(({ icon: Icon, label, title, text, href }, i) => (
                <li key={label} style={{ ["--i" as string]: i }}>
                  <a href={href}>
                    <span className="nb-icon"><Icon size={18} /></span>
                    <span className="nb-copy">
                      <small>{label}</small>
                      <b>{title}</b>
                      <span>{text}</span>
                    </span>
                    <ArrowRight size={16} className="nb-arrow" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="hero2-right">
          <ProfileCard />
        </Reveal>
      </section>

      <section id="how-i-work">
        <SectionHead
          eyebrow="HOW I WORK"
          title={<>What I bring to a <Underline>team</Underline>.</>}
          note="Habits from production support, university teams and enterprise automation."
        />
        <div className="trait-grid">
          {traits.map(([title, icon, text], i) => {
            const Icon = iconFor(icon);
            return (
              <Reveal key={title} delay={i * 0.06} className="card trait">
                <span className="trait-icon"><Icon size={20} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </Reveal>
            );
          })}
        </div>
        <Reveal delay={0.1} className="stat-strip home-stats">
          {stats.map((st) => (
            <div key={st.value}>
              <strong><CountUp value={st.value} /></strong>
              <span>{st.label}</span>
            </div>
          ))}
        </Reveal>
      </section>

      <section id="explore">
        <SectionHead
          eyebrow="EXPLORE"
          title={<>Find out <Underline>more</Underline>.</>}
          note="Projects, my experience and CV, and the story behind it all."
        />
        <div className="explore-grid">
          <Reveal className="explore-wrap">
            <a className="card explore-tile" href="#/projects">
              <div className="explore-art covers-fan" aria-hidden="true">
                {covers.map((c, i) => (
                  <img key={c} src={`./covers/${c}.svg`} alt="" style={{ ["--i" as string]: i }} />
                ))}
              </div>
              <div className="explore-copy">
                <span className="eyebrow">{projects.length} PROJECTS</span>
                <h3>Projects</h3>
                <p>Data and energy, a live D&D app, IoT and ML, enterprise tools and university systems.</p>
                <span className="explore-link">See all projects <ArrowRight size={15} /></span>
              </div>
            </a>
          </Reveal>
          <Reveal delay={0.06} className="explore-wrap">
            <a className="card explore-tile" href="#/experience">
              <div className="explore-art mini-timeline" aria-hidden="true">
                {timeline.map(([y, t, o], i) => (
                  <div key={y} className={"mt-row" + (i === 0 ? " mt-now" : "")}>
                    <span className="mt-year">{y}</span>
                    <span className="mt-dot" />
                    <span className="mt-text"><b>{t}</b>{o}</span>
                  </div>
                ))}
              </div>
              <div className="explore-copy">
                <span className="eyebrow">CV · EXPERIENCE</span>
                <h3>Experience</h3>
                <p>Download my CV, then see my work history, education and certificates.</p>
                <span className="explore-link">Experience and CV <ArrowRight size={15} /></span>
              </div>
            </a>
          </Reveal>
          <Reveal delay={0.12} className="explore-wrap">
            <a className="card explore-tile" href="#/about">
              <div className="explore-art story-frame" aria-hidden="true">
                <img src="./portrait.webp" alt="" />
                <span className="sf-play"><Play size={20} fill="currentColor" /></span>
                <span className="sf-caption">My story · 9 chapters</span>
              </div>
              <div className="explore-copy">
                <span className="eyebrow">PRESENTATION</span>
                <h3>About me</h3>
                <p>From biotechnology and physiotherapy to software: a short presentation, and who I am outside work.</p>
                <span className="explore-link">Watch my story <ArrowRight size={15} /></span>
              </div>
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
