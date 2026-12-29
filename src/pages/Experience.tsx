import { Award, Download, ExternalLink, Languages, Mail } from "lucide-react";
import { Linkedin } from "../components/BrandIcons";
import { certificates, earlier, education, languages, profile } from "../data";
import Reveal from "../components/Reveal";
import SectionHead from "../components/SectionHead";
import Career, { OrgLink } from "../components/Career";
import Certifications from "../components/Certifications";
import { underlined } from "../components/Underline";
import { t } from "../i18n";

// Experience: CV first, then work history, education, certificates and languages, then certifications & training.
export default function Experience() {
  return (
    <>
      <Reveal className="card cv-hero page-top">
        <div className="cv-copy">
          <span className="eyebrow">{t("EXPERIENCE · CV")}</span>
          <h1>{underlined("Looking for someone who can <u>build and run</u> it?")}</h1>
          <p className="lead">
            {t("Three years of 24/7 enterprise IT, enterprise automation at Omterra, and a software engineering degree in Machine Learning and AI. Everything is in my CV: two pages, as a PDF.")}
          </p>
          <div className="actions">
            {profile.cv && (
              <a className="button primary" href={profile.cv} download="Tomasz_Grzeskowiak_CV.pdf">
                <Download size={16} />{" "}{t("Download CV (PDF)")}
              </a>
            )}
            {profile.cv && (
              <a className="button" href={profile.cv} target="_blank" rel="noopener noreferrer">
                {t("Open in browser")}{" "}<ExternalLink size={15} />
              </a>
            )}
          </div>
          <div className="cv-contact">
            {profile.email && <a href={"mailto:" + profile.email}><Mail size={16} /> {profile.email}</a>}
            {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin /> LinkedIn</a>}
          </div>
        </div>
        <a className="cv-thumb" href={profile.cv} target="_blank" rel="noopener noreferrer" aria-label={t("Open the CV")}>
          <img src="./cv-page1.webp" alt={t("First page of the CV")} />
          <span className="cv-badge">{t("PDF · 2 pages")}</span>
        </a>
      </Reveal>

      <section id="experience">
        <SectionHead
          eyebrow={t("WORK")}
          title={underlined("Where I’ve <u>worked</u>.")}
          note={t("From physiotherapy to enterprise databases and enterprise automation.")}
        />
        <Career />
        <Reveal className="card edu-card earlier-card">
          <span className="eyebrow about-label">{t("OTHER WORK")}</span>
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
          eyebrow={t("EDUCATION")}
          title={underlined("What I’ve <u>studied</u>.")}
          note={t("Science, then people, then software.")}
        />
        <div className="two-grid exp-grid">
          <Reveal className="card edu-card">
            <span className="eyebrow about-label">{t("DEGREES")}</span>
            <ol className="edu-list">
              {education.map((e) => {
                const [school, ...rest] = e.org.split(" · "); // only the name of the school is a link
                return (
                  <li key={e.title}>
                    <span className="edu-period">{e.period}</span>
                    <div>
                      <strong>{e.title}</strong>
                      <p><OrgLink name={school} url={e.url} />{rest.map((x) => " · " + x)}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </Reveal>
          <div className="exp-side">
            <Reveal delay={0.06} className="card edu-card">
              <span className="eyebrow about-label">{t("CERTIFICATES AND COURSES")}</span>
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
              <span className="eyebrow about-label">{t("LANGUAGES")}</span>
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

      <Certifications />
    </>
  );
}
