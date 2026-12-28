import { ArrowRight, Download, Play } from "lucide-react";
import { profile, projects } from "../data";
import Reveal from "../components/Reveal";
import { t, tn } from "../i18n";

// What I do: the four areas under the hero.
const areas = [
  [t("Data engineering"), t("Databases and pipelines that hold up in production."), "SQL Server, Azure SQL, DuckDB, SSIS"],
  [t("Automation"), t("Self-service tools and scheduled jobs that remove manual work."), "Power Platform, GitHub Actions"],
  [t("Machine learning"), t("Forecasts and models, from raw data to honest evaluation."), "scikit-learn, pandas, Jupyter"],
  [t("Dashboards"), t("Reports each audience can read at a glance."), "Power BI, React"],
];
const timeline = [
  [t("Now"), t("Digitalization Developer"), "Omterra"],
  ["2024", t("Software Engineering"), "VIA University College"],
  ["2019", "SQL Server DBA", "Atos"],
];
const covers = ["brickops", "rebite", "offshore"];
// Selected work: three projects as cards; Witch & Whiskers has the big section below them.
const picks = ["dk-offshore-watch", "sql-reliability-lab", "so-whats-the-plan"].map((id) => projects.find((p) => p.id === id)!);

// Home: name and role, what I do, three projects and one case study, and the way to the other pages.
export default function Home() {
  const links = [
    ["GitHub", profile.github],
    ["LinkedIn", profile.linkedin],
    [t("Email"), profile.email && "mailto:" + profile.email],
  ].filter((l): l is [string, string] => Boolean(l[1]));
  return (
    <>
      <section id="about" className="ed-hero">
        <div className="ed-hero-copy">
          <h1 className="ed-name">
            <span className="line"><span style={{ ["--i" as string]: 0 }}>Tomasz</span></span>
            <span className="line"><span style={{ ["--i" as string]: 1 }}>Grześkowiak</span></span>
          </h1>
          <Reveal delay={0.1}>
            <p className="ed-role">{t("Software Engineer, specialising in Machine Learning & AI Engineering")}</p>
            <p className="ed-edu">{t("BEng Software Engineering")}<i>·</i>VIA University College</p>
            <p className="ed-lead">
              {t("Digitalization Developer at Omterra (formerly Siemens Gamesa · Siemens Energy), with three years of enterprise IT behind me as a SQL Server DBA. I build reliable data and automation for wind energy.")}
            </p>
            <div className="ed-actions">
              <a className="button primary" href="#/projects">
                {t("See my work")}{" "}<ArrowRight size={16} />
              </a>
              {profile.cv && (
                <a className="button" href={profile.cv} download="Tomasz_Grzeskowiak_CV.pdf">
                  <Download size={16} />{" "}{t("Download CV")}
                </a>
              )}
            </div>
            <p className="ed-links">
              {links.map(([label, href], i) => (
                <span key={label}>
                  {i > 0 && <span className="ed-sep" aria-hidden="true">—</span>}
                  <a
                    href={href}
                    {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {label}
                  </a>
                </span>
              ))}
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.05} className="ed-photo">
          <img src="./portrait.webp" alt={t("Portrait of Tomasz Grześkowiak")} />
        </Reveal>
      </section>

      <section id="what-i-do" className="ed-areas" aria-label={t("What I do")}>
        {areas.map(([title, text, tools], i) => (
          <Reveal key={title} delay={i * 0.06} className="ed-area">
            <i>{String(i + 1).padStart(2, "0")}</i>
            <h2>{title}</h2>
            <p>{text}</p>
            <p className="ed-tools">{tools}</p>
          </Reveal>
        ))}
      </section>

      <section id="selected-work" className="ed-work">
        <div className="ed-head">
          <h2>{t("Selected work")}</h2>
          <p>{t("Crew boats and waves, a database that is broken on purpose and an evening in Aarhus. All {n} are on the projects page.", { n: projects.length })}</p>
        </div>
        <div className="explore-grid">
          {picks.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.06} className="explore-wrap">
              <a className="card explore-tile work-tile" href={"#/project/" + p.id}>
                <div className="explore-art work-art" aria-hidden="true">
                  <img src={`./${p.thumb}`} alt="" />
                </div>
                <div className="explore-copy">
                  <span className="eyebrow">{p.badge}</span>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <span className="explore-link">{t("View the case study")}{" "}<ArrowRight size={15} /></span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal>
        <a className="ed-case" href="#/project/witch-and-whiskers">
          <div className="ed-case-shot">
            <picture>
              <source srcSet="./shots/ww-play-still.webp" media="(prefers-reduced-motion: reduce)" />
              <img className="pixel" src="./shots/ww-play.webp" alt={t("Witch & Whiskers being played: the little witch and her cat fight jam jars in the cellar")} width={480} height={480} loading="lazy" />
            </picture>
          </div>
          <div className="ed-case-copy">
            <small>{t("PLAY IN THE BROWSER · OWN PROJECT")}</small>
            <h2>{t("Witch & Whiskers — a cellar that is never the same twice.")}</h2>
            <p>
              {t("A cosy pixel-art game in a single HTML file. Every attempt builds nine new floors from 22 rooms, and a test builds hundreds of routes to prove that every floor can be finished.")}
            </p>
            <span className="ed-case-link">{t("See the game and how it is made")}{" "}<ArrowRight size={15} /></span>
          </div>
        </a>
      </Reveal>

      <section id="explore" className="ed-explore">
        <div className="ed-head">
          <h2>{t("Find out more")}</h2>
          <p>{t("Projects, my experience and CV, and the story behind it all.")}</p>
        </div>
        <div className="explore-grid">
          <Reveal className="explore-wrap">
            <a className="card explore-tile" href="#/projects">
              <div className="explore-art covers-fan" aria-hidden="true">
                {covers.map((c, i) => (
                  <img key={c} src={`./covers/${c}.svg`} alt="" style={{ ["--i" as string]: i }} />
                ))}
              </div>
              <div className="explore-copy">
                <span className="eyebrow">{tn(projects.length, "{n} project|{n} projects")}</span>
                <h3>{t("Projects")}</h3>
                <p>{t("Two games you can play in the browser, energy forecasts, manufacturing support, a food diary app, enterprise tools and university systems.")}</p>
                <span className="explore-link">{t("See all projects")}{" "}<ArrowRight size={15} /></span>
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
                <span className="eyebrow">{t("CV and experience")}</span>
                <h3>{t("Experience")}</h3>
                <p>{t("Download my CV, then see my work history, education and certificates.")}</p>
                <span className="explore-link">{t("Experience and CV")}{" "}<ArrowRight size={15} /></span>
              </div>
            </a>
          </Reveal>
          <Reveal delay={0.12} className="explore-wrap">
            <a className="card explore-tile" href="#/about">
              <div className="explore-art story-frame" aria-hidden="true">
                <img src="./portrait.webp" alt="" />
                <span className="sf-play"><Play size={20} fill="currentColor" /></span>
                <span className="sf-caption">{t("My story · 9 chapters")}</span>
              </div>
              <div className="explore-copy">
                <span className="eyebrow">{t("Presentation")}</span>
                <h3>{t("About me")}</h3>
                <p>{t("From biotechnology and physiotherapy to software: a short presentation, and who I am outside work.")}</p>
                <span className="explore-link">{t("Watch my story")}{" "}<ArrowRight size={15} /></span>
              </div>
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
