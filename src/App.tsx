import { useEffect, useState } from "react";
import { ArrowUp, Mail, Menu, Moon, Sun, X } from "lucide-react";
import { Github, Linkedin } from "./components/BrandIcons";
import { profile, projects } from "./data";
import Home from "./pages/Home";
import ProjectPage from "./pages/ProjectPage";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Experience from "./pages/Experience";
import Contact from "./components/Contact";
import LangSwitch from "./components/LangSwitch";
import { t } from "./i18n";

// Entries starting with "#/" are pages; "contact" scrolls to the contact card at the end of every page.
const nav = [
  ["#/projects", t("Projects")],
  ["#/experience", t("Experience")],
  ["#/about", t("About me")],
  ["contact", t("Contact")],
];
const titles: Record<string, string> = { "#/projects": t("Projects"), "#/experience": t("Experience and CV"), "#/about": t("About me") };
const isPage = (id: string) => id.startsWith("#/");

function readRoute() {
  return location.hash === "#/story" ? "#/about" : location.hash || "#/";
}

export default function App() {
  const [route, setRoute] = useState(readRoute);
  const [light, setLight] = useState(() => {
    // Light is the default; only an explicit choice of dark is remembered.
    try { return localStorage.getItem("theme-v2") !== "dark"; } catch { return true; }
  });
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  // Hash routing (the old #/story link now opens the About page with the presentation).
  useEffect(() => {
    const handler = () => {
      if (location.hash === "#/story") history.replaceState(null, "", "#/about");
      setRoute(readRoute());
      setMenu(false);
      window.scrollTo(0, 0);
    };
    if (location.hash === "#/story") handler();
    window.addEventListener("hashchange", handler);
    return () => window.removeEventListener("hashchange", handler);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = light ? "light" : "dark";
  }, [light]);

  // Header shadow and reading progress on scroll.
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [route]);

  const detail = projects.find((p) => route === "#/project/" + p.id);
  const home = route === "#/";
  const about = route === "#/about";
  // A project page belongs to the Projects section of the top bar.
  const section = detail ? "#/projects" : route;

  useEffect(() => {
    document.title = detail
      ? `${detail.title} — ${profile.name}`
      : titles[route]
        ? `${titles[route]} — ${profile.name}`
        : `${profile.name} — ${t("Software Engineer, Data & AI")}`;
  }, [detail, route]);

  const jump = (id: string) => {
    if (isPage(id)) {
      location.hash = id;
      setMenu(false);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenu(false);
  };

  return (
    <>
      <div className="bg-aura" aria-hidden="true" />
      <div className="progress-bar" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      <header className={scrolled ? "scrolled" : ""}>
        <div className="header-inner">
          <a className="brand ed-brand" href="#/" aria-label={t("Tomasz Grześkowiak, home")}>Tomasz Grześkowiak</a>
          <nav className={"topnav" + (menu ? " open" : "")} aria-label={t("Main")}>
            {nav.map(([id, label]) => (
              <button key={id} className={section === id ? "active" : ""} onClick={() => jump(id)}>
                {label}
              </button>
            ))}
          </nav>
          <div className="header-actions">
            <div className="header-social">
              {profile.github && <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github /></a>}
              {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin /></a>}
              {profile.email && <a href={"mailto:" + profile.email} aria-label={t("Email")}><Mail size={19} /></a>}
            </div>
            <LangSwitch />
            <button className="icon-btn theme-btn" aria-label={t("Toggle color theme")} onClick={() => {
              try { localStorage.setItem("theme-v2", light ? "dark" : "light"); } catch { /* storage unavailable */ }
              setLight(!light);
            }}>
              {light ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <button className="icon-btn mobile-menu" aria-label={t("Toggle navigation")} onClick={() => setMenu(!menu)}>
              {menu ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </header>

      <main className="shell route" key={route}>
        {home ? (
          <Home />
        ) : route === "#/projects" ? (
          <Projects />
        ) : route === "#/experience" ? (
          <Experience />
        ) : about ? (
          <About onFinish={() => jump("#/projects")} />
        ) : detail ? (
          <ProjectPage key={detail.id} p={detail} />
        ) : (
          <div className="not-found">
            <h1>{t("Page not found.")}</h1>
            <a className="button" href="#/">{t("Return home")}</a>
          </div>
        )}
        {(home || titles[route] || detail) && <Contact />}
      </main>

      <button
        type="button"
        className={"to-top" + (progress > 0.06 && progress < 0.97 ? " show" : "")}
        aria-label={t("Back to top")}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <svg viewBox="0 0 44 44" className="to-top-ring" aria-hidden="true">
          <circle cx="22" cy="22" r="20" className="ring-bg" />
          <circle cx="22" cy="22" r="20" className="ring" style={{ strokeDashoffset: 125.66 * (1 - progress) }} />
        </svg>
        <ArrowUp size={16} />
      </button>

      <footer className="shell site-footer">
        <div className="footer-top">
          <div>
            <a className="brand ed-brand" href="#/">Tomasz Grześkowiak</a>
            <p>{t("Software engineering, data and AI. Based in Horsens, Denmark.")}</p>
          </div>
          <nav className="footer-nav" aria-label={t("Footer")}>
            {nav.map(([id, label]) => (
              <button key={id} onClick={() => jump(id)}>{label}</button>
            ))}
          </nav>
          <div className="footer-social">
            {profile.github && <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github /></a>}
            {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin /></a>}
            {profile.email && <a href={"mailto:" + profile.email} aria-label={t("Email")}><Mail size={18} /></a>}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>{t("Built with React, TypeScript & Vite")}</span>
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            {t("Back to top")}{" "}<ArrowUp size={14} />
          </button>
        </div>
      </footer>
    </>
  );
}
