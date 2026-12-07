import { Award, Download, ExternalLink, FileText, Languages, Mail } from "lucide-react";
import { Linkedin } from "../components/BrandIcons";
import { certificates, earlier, education, languages, profile } from "../data";
import Reveal from "../components/Reveal";
import Underline from "../components/Underline";
import SectionHead from "../components/SectionHead";
import Career from "../components/Career";

// Experience: CV first, then work history, education, certificates and languages.
export default function Experience() {
  return (
    <>
      <Reveal className="card cv-hero page-top">
        <div className="cv-copy">
          <span className="eyebrow">EXPERIENCE · CV</span>
          <h1>Looking for someone who can <Underline>build and run</Underline> it?</h1>
          <p className="lead">
            Three years of 24/7 enterprise IT, enterprise automation at Omterra, and a software engineering degree in
            Machine Learning and AI. Everything is in my CV, two pages, as a PDF or a Word file.
          </p>
          <div className="actions">
            {profile.cv && (
              <a className="button primary" href={profile.cv} download="Tomasz_Grzeskowiak_CV.pdf">
                <Download size={16} /> Download CV (PDF)
              </a>
            )}
            {profile.cvDocx && (
              <a className="button" href={profile.cvDocx} download="Tomasz_Grzeskowiak_CV.docx">
                <FileText size={15} /> Word (.docx)
              </a>
            )}
            {profile.cv && (
              <a className="button" href={profile.cv} target="_blank" rel="noopener noreferrer">
                Open in browser <ExternalLink size={15} />
              </a>
            )}
          </div>
          <div className="cv-contact">
            {profile.email && <a href={"mailto:" + profile.email}><Mail size={16} /> {profile.email}</a>}
            {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin /> LinkedIn</a>}
          </div>
        </div>
        <a className="cv-thumb" href={profile.cv} target="_blank" rel="noopener noreferrer" aria-label="Open the CV">
          <img src="./cv-page1.webp" alt="First page of the CV" />
          <span className="cv-badge">PDF · 2 pages</span>
        </a>
      </Reveal>

      <section id="experience">
        <SectionHead
          eyebrow="WORK"
          title={<>Where I’ve <Underline>worked</Underline>.</>}
          note="From enterprise databases to enterprise automation."
        />
        <Career />
        <Reveal className="card edu-card earlier-card">
          <span className="eyebrow about-label">EARLIER EXPERIENCE</span>
          <ol className="edu-list">
            {earlier.map((e) => (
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
      </section>

      <section id="education">
        <SectionHead
          eyebrow="EDUCATION"
          title={<>What I’ve <Underline>studied</Underline>.</>}
          note="Science, then people, then software."
        />
        <div className="two-grid exp-grid">
          <Reveal className="card edu-card">
            <span className="eyebrow about-label">DEGREES</span>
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
          <div className="exp-side">
            <Reveal delay={0.06} className="card edu-card">
              <span className="eyebrow about-label">CERTIFICATES AND COURSES</span>
              <ul className="cert-list">
                {certificates.map((c) => (
                  <li key={c.title}>
                    <span className="cert-icon"><Award size={20} /></span>
                    <div>
                      <strong>{c.title}</strong>
                      <p>{c.org} · {c.date}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.12} className="card edu-card">
              <span className="eyebrow about-label">LANGUAGES</span>
              <ul className="lang-list">
                {languages.map(([l, lvl], i) => (
                  <li key={l} style={{ ["--i" as string]: i }}>
                    <Languages size={16} />
                    <strong>{l}</strong>
                    <span>{lvl}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
