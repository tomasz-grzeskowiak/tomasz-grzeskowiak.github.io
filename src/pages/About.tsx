import { Download, HeartHandshake, Mail } from "lucide-react";
import { atMyBest, howIWork, profile, volunteering } from "../data";
import { iconFor } from "../components/icons";
import Reveal from "../components/Reveal";
import Story from "../components/Story";
import Underline from "../components/Underline";
import SectionHead from "../components/SectionHead";

const interests = [
  ["Fantasy & science fiction", "Books, films and worlds that someone thought through to the last detail."],
  ["Tabletop games", "Dungeons & Dragons, which is where my Bestiary project comes from."],
  ["Botany", "Plants at home, and the reason Plantify waters them on its own."],
];

// About me: a personal introduction, how I work, the "My story" presentation, and life beyond work.
export default function About({ onFinish }: { onFinish: () => void }) {
  return (
    <>
      <Reveal className="card about-hero page-top">
        <div>
          <span className="eyebrow about-label">ABOUT ME</span>
          <h1>From science and people to <Underline>real systems</Underline>.</h1>
          <p className="lead">
            I started in biotechnology and physiotherapy: complex systems first, then the human side of problems. Then I spent three
            years as a SQL Server database administrator at Atos, keeping around 500 production instances healthy. That taught me
            what reliable systems take.
          </p>
          <p>
            In 2024 I moved to Denmark to study software engineering at VIA University College, specialising in Machine Learning and AI
            Engineering. Today I build internal tools and automation as a digitalization developer at Omterra (formerly Siemens Gamesa · Siemens Energy). I care about building things that work well for the people who use them.
          </p>
          <div className="actions">
            {profile.cv && (
              <a className="button primary" href={profile.cv} download="Tomasz_Grzeskowiak_CV.pdf">
                <Download size={16} /> Download CV
              </a>
            )}
            {profile.email && (
              <a className="button" href={"mailto:" + profile.email}><Mail size={16} /> Email me</a>
            )}
          </div>
        </div>
        <div className="about-art">
          <img src="./portrait.webp" alt="Tomasz Grześkowiak" />
        </div>
      </Reveal>

      <section id="how-i-work">
        <SectionHead
          eyebrow="HOW I WORK"
          title={<>How I <Underline>work</Underline>.</>}
          note="Six traits from my Predictive Index and Praice soft-skill assessments, each backed by something I’ve done."
        />
        <Reveal className="card work-card">
          <div className="feature-list work-list">
            {howIWork.map((t) => {
              const I = iconFor(t.icon);
              return (
                <div key={t.title} className="feature">
                  <span className="case-icon"><I size={18} /></span>
                  <div>
                    <h3>{t.title}</h3>
                    <p>{t.body}</p>
                    <p className="proof">{t.proof}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="best-with">
            <span className="eyebrow">AT MY BEST WITH</span>
            <div className="tags work-tags">
              {atMyBest.map((w) => (
                <span key={w}>{w}</span>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <section id="my-story">
        <SectionHead
          eyebrow="PRESENTATION"
          title={<>My <Underline>story</Underline>.</>}
          note="Eight short chapters: my background, my work, my own projects and what’s next."
        />
        <Reveal>
          <Story onFinish={onFinish} />
        </Reveal>
      </section>
      <div className="two-grid about-grid">
        <Reveal className="card edu-card">
          <span className="eyebrow about-label">BEYOND WORK</span>
          <ul className="edu-list interests">
            {interests.map(([t, d]) => (
              <li key={t}>
                <strong>{t}</strong>
                <p>{d}</p>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="card edu-card" delay={0.08}>
          <span className="eyebrow about-label">VOLUNTEERING</span>
          <div className="volunteer">
            <span className="cert-icon"><HeartHandshake size={20} /></span>
            <div>
              <strong>{volunteering.title}</strong>
              <p>{volunteering.org}</p>
              <span className="edu-period">{volunteering.period}</span>
            </div>
          </div>
          <p className="volunteer-note">
            Care and everyday support for people living with Alzheimer’s disease and multiple sclerosis, alongside my studies.
          </p>
        </Reveal>
      </div>
    </>
  );
}
