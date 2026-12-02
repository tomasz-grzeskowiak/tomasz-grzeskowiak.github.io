import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowUp, Mail, Menu, Moon, Sun, X } from "lucide-react";
import { Github, Linkedin } from "./components/BrandIcons";
import { profile, projects } from "./data";
import Home from "./pages/Home";
import ProjectPage from "./pages/ProjectPage";

const nav = [
  ["about", "About"],
  ["skills", "Skills"],
  ["my-story", "Presentation"],
  ["experience", "Experience"],
  ["work", "Projects"],
  ["contact", "Contact"],
];

function readRoute() {
  return location.hash === "#/story" ? "#/" : location.hash || "#/";
}

export default function App() {
  const [route, setRoute] = useState(readRoute);
  const [light, setLight] = useState(() => {
    try { return localStorage.getItem("theme") === "light"; } catch { return false; }
  });
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  // Hash routing (also redirects the old #/story link to the embedded presentation).
  useEffect(() => {
    const handler = () => {
      const legacy = location.hash === "#/story";
      setRoute(readRoute());
      setMenu(false);
      if (legacy) {
        history.replaceState(null, "", "#/");
        requestAnimationFrame(() => document.getElementById("my-story")?.scrollIntoView());
      } else window.scrollTo(0, 0);
    };
    if (location.hash === "#/story") handler();
    window.addEventListener("hashchange", handler);
    return () => window.removeEventListener("hashchange", handler);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = light ? "light" : "dark";
    try { localStorage.setItem("theme", light ? "light" : "dark"); } catch { /* storage unavailable */ }
  }, [light]);

  // Header shadow on scroll + highlight the section in view.
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    nav.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, [route]);

  const detail = projects.find((p) => route === "#/project/" + p.id);
  const home = route === "#/";

  useEffect(() => {
    document.title = detail ? `${detail.title} — ${profile.name}` : `${profile.name} — Data, AI & Enterprise Automation`;
  }, [detail]);

  const jump = (id: string) => {
    if (!home) {
      location.hash = "#/";
      setTimeout(() => document.getElementById(id)?.scrollIntoView(), 100);
    } else document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenu(false);
  };

  return (
    <>
      <div className="bg-aura" aria-hidden="true" />
      <div className="progress-bar" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      <header className={scrolled ? "scrolled" : ""}>
        <div className="header-inner">
          <a className="brand" href="#/">TG<span>.</span></a>
          <nav className={menu ? "open" : ""}>
            {nav.map(([id, label]) => (
              <button key={id} className={home && active === id ? "active" : ""} onClick={() => jump(id)}>
                {home && active === id && (
                  <motion.span layoutId="nav-pill" className="nav-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
                )}
                <span className="nav-label">{label}</span>
              </button>
            ))}
          </nav>
          <div className="header-actions">
            <button className="icon-btn" aria-label="Toggle color theme" onClick={() => setLight(!light)}>
              {light ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <button className="icon-btn mobile-menu" aria-label="Toggle navigation" onClick={() => setMenu(!menu)}>
              {menu ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </header>

      <main className="shell route" key={route}>
        {home ? (
          <Home jump={jump} />
        ) : detail ? (
          <ProjectPage key={detail.id} p={detail} />
        ) : (
          <div className="not-found">
            <h1>Page not found.</h1>
            <a className="button" href="#/">Return home</a>
          </div>
        )}
      </main>

      <button
        type="button"
        className={"to-top" + (progress > 0.06 && progress < 0.97 ? " show" : "")}
        aria-label="Back to top"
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
            <a className="brand" href="#/">TG<span>.</span></a>
            <p>Data, AI and enterprise automation. Based in Horsens, Denmark.</p>
          </div>
          <nav className="footer-nav" aria-label="Footer">
            {nav.map(([id, label]) => (
              <button key={id} onClick={() => jump(id)}>{label}</button>
            ))}
          </nav>
          <div className="footer-social">
            {profile.github && <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github /></a>}
            {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin /></a>}
            {profile.email && <a href={"mailto:" + profile.email} aria-label="Email"><Mail size={18} /></a>}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>Built with React, TypeScript & Vite</span>
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            Back to top <ArrowUp size={14} />
          </button>
        </div>
      </footer>
    </>
  );
}
