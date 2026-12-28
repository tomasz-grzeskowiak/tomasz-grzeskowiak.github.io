import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import { ArrowLeft, ArrowRight, Download, FileText, Mail, Maximize, Minimize, Pause, Play, RotateCcw } from "lucide-react";
import { profile, projects, story } from "../data";
import { lang, t, tn, tx } from "../i18n";

/* ───────────────────────────── Palette ───────────────────────────── */
const K = {
  lav: "#d8c39f", lavD: "#a4885f", green: "#8fd694", greenD: "#5fb06a", sky: "#7cc0ee", skyD: "#3f8fc4",
  peach: "#f2b880", peachD: "#d98d4a", coral: "#ff8a8a", coralD: "#d65b63", ink: "#04221d", white: "#f1fbf8",
};

/* ───────────────────────── Step-reveal element ───────────────────────── */
type Anim = "pop" | "drop" | "left" | "right" | "fade" | "up";
function It({ s = 0, u, a = "up", d = 0, x, y, w, z, step, children, className = "", style }: {
  s?: number; u?: number; a?: Anim; d?: number; x: number; y: number; w?: number; z?: number; step: number;
  children: ReactNode; className?: string; style?: CSSProperties;
}) {
  const on = step >= s && (u === undefined || step <= u);
  const gone = u !== undefined && step > u;
  return (
    <div
      className={`st-it st-${a}${on ? " on" : ""}${gone ? " gone" : ""} ${className}`}
      style={{ left: x, top: y, width: w, zIndex: z, ["--d" as string]: `${d}s`, ...style }}
      inert={!on}
    >
      {children}
    </div>
  );
}
const Float = ({ children, fd = 0, cls = "st-float" }: { children: ReactNode; fd?: number; cls?: string }) => (
  <div className={cls} style={{ ["--fd" as string]: `${fd}s` }}>{children}</div>
);

/* ───────────────────────────── Little cast ───────────────────────────── */
const Eyes = ({ cx, cy, g = 26, r = 7 }: { cx: number; cy: number; g?: number; r?: number }) => (
  <g className="st-eyes">
    <ellipse cx={cx - g / 2} cy={cy} rx={r} ry={r * 1.2} fill="#fff" />
    <ellipse cx={cx + g / 2} cy={cy} rx={r} ry={r * 1.2} fill="#fff" />
    <circle cx={cx - g / 2 + 2} cy={cy + 2} r={r * 0.5} fill={K.ink} />
    <circle cx={cx + g / 2 + 2} cy={cy + 2} r={r * 0.5} fill={K.ink} />
  </g>
);
const Smile = ({ cx, cy, w = 16 }: { cx: number; cy: number; w?: number }) => (
  <path d={`M${cx - w / 2} ${cy} q${w / 2} ${w * 0.45} ${w} 0`} stroke={K.ink} strokeWidth="3.5" fill="none" strokeLinecap="round" />
);

const Flask = () => (
  <svg width="230" height="300" viewBox="0 0 230 300" aria-hidden="true">
    <rect x="80" y="10" width="70" height="24" rx="10" fill={K.lavD} />
    <path d="M92 34 v80 L28 250 q-12 34 26 34 h122 q38 0 26 -34 L138 114 v-80 z" fill="rgba(255,255,255,.12)" stroke={K.lav} strokeWidth="6" strokeLinejoin="round" />
    <path d="M60 200 q55 -22 110 0 L196 256 q10 22 -18 22 H52 q-28 0 -18 -22 z" fill={K.green} />
    <Eyes cx={115} cy={236} g={34} r={8} />
    <Smile cx={115} cy={258} w={18} />
    <circle className="st-rise" style={{ ["--fd" as string]: "0s" }} cx="95" cy="190" r="9" fill={K.green} />
    <circle className="st-rise" style={{ ["--fd" as string]: ".9s" }} cx="130" cy="185" r="6" fill={K.green} />
    <circle className="st-rise" style={{ ["--fd" as string]: "1.7s" }} cx="112" cy="192" r="7" fill={K.green} />
  </svg>
);
const Helix = () => (
  <svg width="120" height="300" viewBox="0 0 120 300" aria-hidden="true">
    {Array.from({ length: 11 }).map((_, i) => {
      const y = 15 + i * 27, a = Math.sin(i * 0.75) * 40;
      return (
        <g key={i}>
          <line x1={60 - a} y1={y} x2={60 + a} y2={y} stroke="rgba(255,255,255,.35)" strokeWidth="4" />
          <circle cx={60 - a} cy={y} r="9" fill={K.sky} />
          <circle cx={60 + a} cy={y} r="9" fill={K.peach} />
        </g>
      );
    })}
  </svg>
);
const Heart = () => (
  <svg width="150" height="140" viewBox="0 0 150 140" aria-hidden="true">
    <path d="M75 132 C 20 96, 0 66, 8 38 C 16 10, 54 4, 75 34 C 96 4, 134 10, 142 38 C 150 66, 130 96, 75 132 Z" fill={K.coral} />
    <path d="M22 62 h28 l10 -18 l14 36 l12 -24 h42" stroke={K.ink} strokeWidth="6" fill="none" strokeLinejoin="round" strokeLinecap="round" />
  </svg>
);
function Rack() {
  return (
    <svg width="300" height="380" viewBox="0 0 300 380" aria-hidden="true">
      <rect x="10" y="10" width="280" height="360" rx="26" fill="#0d3b3a" stroke={K.lav} strokeOpacity=".4" strokeWidth="3" />
      {Array.from({ length: 6 }).map((_, i) => (
        <g key={i} transform={`translate(34 ${36 + i * 54})`}>
          <rect width="232" height="40" rx="10" fill="#15514e" />
          {[0, 1, 2, 3].map((k) => (
            <rect key={k} x={14 + k * 22} y="14" width="12" height="12" rx="3" fill={k % 2 ? K.green : K.sky} className="st-blink" style={{ ["--fd" as string]: `${(i * 4 + k) * 0.17}s` }} />
          ))}
          {[0, 1, 2].map((k) => <rect key={k} x={130 + k * 30} y="10" width="20" height="20" rx="5" fill="#1f6662" />)}
        </g>
      ))}
    </svg>
  );
}
const Cap = () => (
  <svg width="220" height="170" viewBox="0 0 220 170" aria-hidden="true">
    <path d="M110 10 L210 54 L110 98 L10 54 Z" fill={K.lav} />
    <path d="M50 74 v44 q60 34 120 0 v-44 L110 98 Z" fill={K.lavD} />
    <path d="M190 62 v58" stroke={K.peach} strokeWidth="6" strokeLinecap="round" />
    <circle cx="190" cy="126" r="11" fill={K.peach} />
  </svg>
);
function Turbine() {
  return (
    <svg width="230" height="420" viewBox="0 0 230 420" aria-hidden="true">
      <path d="M106 410 L114 140 L124 410 Z" fill="#eef1fb" />
      <g className="st-spin" style={{ transformOrigin: "115px 136px" }}>
        {[0, 120, 240].map((a) => <path key={a} d="M115 136 L106 30 Q115 18 124 30 Z" fill="#eef1fb" transform={`rotate(${a} 115 136)`} />)}
      </g>
      <circle cx="115" cy="136" r="12" fill={K.lav} />
    </svg>
  );
}
const D20 = () => (
  <svg width="220" height="240" viewBox="-110 -120 220 240" aria-hidden="true">
    <polygon points="0,-110 95,-55 95,55 0,110 -95,55 -95,-55" fill="#7b1e1e" />
    <polygon points="0,-110 95,-55 0,-68" fill="#9e3434" /><polygon points="95,-55 95,55 52,35" fill="#6a1717" />
    <polygon points="95,55 0,110 52,35" fill="#5c1313" /><polygon points="0,110 -95,55 -52,35" fill="#731b1b" />
    <polygon points="-95,55 -95,-55 -52,35" fill="#8a2626" /><polygon points="-95,-55 0,-110 0,-68" fill="#8f2a2a" />
    <polygon points="0,-68 52,35 -52,35" fill="#a83c3c" />
    <text x="0" y="16" textAnchor="middle" fontSize="40" fontWeight="800" fill="#fbe9d6">20</text>
  </svg>
);
const Card = ({ children, w, style }: { children: ReactNode; w?: number; style?: CSSProperties }) => (
  <div className="st-card" style={{ width: w, ...style }}>{children}</div>
);
const Orbit = ({ size = 300, photo = true }: { size?: number; photo?: boolean }) => (
  <div className="st-orbit" style={{ width: size, height: size }}>
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="95" fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth="1.2" strokeDasharray="2 7" strokeLinecap="round" />
      <g className="st-arc-a"><circle cx="100" cy="100" r="86" fill="none" stroke={K.lav} strokeWidth="4" strokeLinecap="round" strokeDasharray="120 420" /></g>
      <g className="st-arc-b"><circle cx="100" cy="100" r="86" fill="none" stroke={K.green} strokeWidth="4" strokeLinecap="round" strokeDasharray="36 504" strokeDashoffset="-250" /></g>
    </svg>
    {photo && <img src="./portrait.webp" alt="" />}
  </div>
);
const Pill = ({ children, c }: { children: ReactNode; c?: string }) => (
  <span className="st-pill" style={c ? { background: c, color: K.ink } : undefined}>{children}</span>
);
const Head = ({ k, t, step }: { k: string; t: ReactNode; step: number }) => (
  <It x={90} y={70} w={1420} a="left" step={step}>
    <div className="st-kick">{k}</div>
    <div className="st-title">{t}</div>
  </It>
);
const Stat = ({ v, l }: { v: string; l: string }) => (
  <div className="st-stat"><b>{v}</b><span>{l}</span></div>
);

/* A project's own cover, title and a short line (its badge unless told otherwise). */
function project(id: string) {
  const p = projects.find((x) => x.id === id);
  if (!p) throw new Error(`Unknown project: ${id}`);
  return p;
}
const Tile = ({ id, line }: { id: string; line?: string }) => {
  const p = project(id);
  return (
    <figure className="st-cover">
      <img src={p.thumb} alt="" />
      <figcaption><b>{p.title}</b><span>{line ?? p.badge}</span></figcaption>
    </figure>
  );
};

/* ───────────────────────────── Scenes ───────────────────────────── */
// The words come from `story` in data.ts, which the text version shows too. `times` says how long
// each step stays on screen while the presentation plays by itself (one entry per step, from 0).
const C = story;
// Marked words inside a translated line: <s> is the coloured part of a big title, <e> an emphasised part.
const mark = { s: (w: string) => <span>{w}</span>, e: (w: string) => <em>{w}</em> };
type Ctx = { poster: boolean; done: () => void };
type Scene = { steps: number; times: number[]; render: (step: number, ctx: Ctx) => ReactNode };
const timeline = [
  { y: "2011", t: t("Science") }, { y: "2019", t: t("Enterprise IT") }, { y: "2024", t: t("Denmark & VIA") },
  { y: "2026", t: t("Industry") }, { y: t("Now"), t: t("What’s next") },
];
const STUDY: [string, string][] = [["sep1", "2024 · Java"], ["sep2", t("2025 · Client/server")], ["viacalendar", "2025 · C# + Java, gRPC"]];
const OWN = C[6].projects ?? [];
const STAGE_COVERS = [...STUDY.map(([id]) => id), "plantify", ...OWN].map((id) => project(id).thumb ?? "");

// The greeting stands on one line next to the portrait, so a longer one is set smaller.
const HELLO_SIZE = { en: 150, pl: 92, da: 104 }[lang];

const S: Scene[] = [
  {
    steps: 2, times: [3000, 2500, 3500], render: (st, { poster }) => (<>
      <It x={110} y={190} a="fade" step={st}><div className="st-kick">{C[0].kicker}</div></It>
      <It x={110} y={235} d={0.1} step={st}><div className="st-hero" style={{ fontSize: HELLO_SIZE }}>{tx("Hi, I’m <s>Tomasz.</s>", mark)}</div></It>
      <It x={110} y={420} d={0.25} step={st}><div className="st-sub">{t("Data · AI · Enterprise automation")}</div></It>
      {poster ? (
        <It x={110} y={496} step={st}>
          <span className="st-playpill"><i><Play fill="currentColor" size={28} /></i>{t("Play my story")} <small>{LEN}</small></span>
        </It>
      ) : (
        <It x={110} y={500} s={1} step={st}>
          <div className="st-row"><Pill>{t("Science background")}</Pill><Pill>{t("Enterprise IT")}</Pill><Pill>{t("Software engineering")}</Pill></div>
        </It>
      )}
      <It x={1080} y={150} a="pop" d={0.2} step={st}><Float><Orbit size={400} /></Float></It>
      <It x={110} y={640} w={1380} s={2} a="fade" step={st}>
        <div className="st-chapters">
          {timeline.map((c, i) => (
            <div key={c.t} className="st-ch" style={{ ["--d" as string]: `${0.15 + i * 0.12}s` }}>
              <span className="st-ch-dot">{c.y}</span><span>{c.t}</span>
            </div>
          ))}
        </div>
      </It>
    </>),
  },
  {
    steps: 3, times: [2500, 3200, 3500, 3500], render: (st) => (<>
      <Head k={C[1].kicker} t={C[1].title} step={st} />
      <It x={120} y={300} a="pop" step={st}><Float><Flask /></Float></It>
      <It x={360} y={300} a="pop" d={0.15} step={st}><Float fd={0.8}><Helix /></Float></It>
      <It x={330} y={640} s={2} a="pop" step={st}><Float fd={0.4}><Heart /></Float></It>
      <It x={760} y={260} w={740} s={1} a="right" step={st}>
        <Card><div className="st-yr">2011–2016</div><h3>{t("BEng Biotechnology")}</h3><p>{t("Analytical thinking and complex biological systems.")}</p></Card>
      </It>
      <It x={760} y={450} w={740} s={2} a="right" step={st}>
        <Card><div className="st-yr">2013–2020</div><h3>{t("Massage therapy · MSc Physiotherapy")}</h3><p>{t("Working with people, and seeing problems from their side.")}</p></Card>
      </It>
      <It x={760} y={690} w={740} s={3} step={st}>
        <div className="st-cap">{tx("Complex systems first, <e>then the human side of problems.</e>", mark)}</div>
      </It>
    </>),
  },
  {
    steps: 3, times: [2500, 3000, 3000, 4000], render: (st) => (<>
      <Head k={C[2].kicker} t={C[2].title} step={st} />
      <It x={140} y={250} a="drop" step={st}><Rack /></It>
      <It x={560} y={270} s={1} a="pop" step={st}><Stat v="~500" l={t("SQL Server instances in the environment I supported")} /></It>
      <It x={1030} y={270} s={2} a="pop" step={st}><Stat v="12 TB+" l={t("the largest databases I looked after")} /></It>
      <It x={560} y={560} s={3} a="pop" step={st}><Stat v="24/7" l={t("on-call rotations for production systems")} /></It>
      <It x={1030} y={580} w={470} s={3} a="right" d={0.2} step={st}>
        <div className="st-row"><Pill>{t("Always On")}</Pill><Pill>{t("Migrations")}</Pill><Pill>{t("Backup & recovery")}</Pill><Pill>{t("Performance")}</Pill><Pill>{t("SSIS / SSRS")}</Pill></div>
      </It>
    </>),
  },
  {
    steps: 3, times: [2200, 3000, 3500, 3500], render: (st) => (<>
      <Head k={C[3].kicker} t={C[3].title} step={st} />
      <It x={0} y={0} s={1} a="fade" step={st} z={0}>
        <svg width="1600" height="900" aria-hidden="true">
          <path d="M330 650 C 420 430, 640 380, 760 330" stroke="rgba(255,255,255,.45)" strokeWidth="5" strokeDasharray="4 14" strokeLinecap="round" fill="none" />
          <circle r="11" fill={K.peach}><animateMotion dur="2.6s" repeatCount="indefinite" path="M330 650 C 420 430, 640 380, 760 330" /></circle>
        </svg>
      </It>
      <It x={250} y={660} s={1} a="pop" step={st}><div className="st-place"><span style={{ background: K.coral }} />{t("Poland")}</div></It>
      <It x={700} y={270} s={1} a="pop" d={0.4} step={st}><div className="st-place"><span style={{ background: K.sky }} />{t("Denmark")}</div></It>
      <It x={980} y={250} s={2} a="drop" step={st}><Float><Cap /></Float></It>
      <It x={900} y={450} w={600} s={2} a="right" d={0.2} step={st}>
        <Card><div className="st-yr">{t("2024–2028 (expected)")}</div><h3>{t("BEng Software Engineering")}</h3><p>{t("VIA University College, Horsens")}</p></Card>
      </It>
      <It x={900} y={650} w={600} s={3} a="pop" step={st}>
        <div className="st-row" style={{ justifyContent: "flex-start" }}><Pill c={K.green}>{t("Specialisation: Machine Learning & AI Engineering")}</Pill></div>
      </It>
    </>),
  },
  {
    steps: 3, times: [2200, 4500, 3500, 3500], render: (st) => (<>
      <Head k={C[4].kicker} t={C[4].title} step={st} />
      {STUDY.map(([id, line], i) => (
        <It key={id} x={110 + i * 330} y={600 - i * 85} w={300} s={1} a="drop" d={i * 0.18} step={st}><Tile id={id} line={line} /></It>
      ))}
      <It x={1100} y={330} w={400} s={2} a="pop" step={st}><Tile id="plantify" line={t("2026 · IoT + machine learning")} /></It>
      <It x={110} y={262} w={980} s={3} step={st}>
        <div className="st-row"><Pill c={K.green}>{t("IoT")}</Pill><Pill c={K.sky}>{t("Backend")}</Pill><Pill c={K.lav}>{t("Machine learning")}</Pill><Pill c={K.peach}>{t("Scrum Master in three projects")}</Pill></div>
      </It>
    </>),
  },
  {
    steps: 4, times: [2200, 3000, 3200, 4000, 4000], render: (st) => (<>
      <Head k={C[5].kicker} t={C[5].title} step={st} />
      <It x={100} y={260} w={420} s={1} a="left" step={st}>
        <Card>
          <div className="st-yr">{t("Recruitment case")}</div><h3>{t("Power BI reporting")}</h3>
          <div className="st-bars">{[60, 90, 45, 110, 80, 130].map((h, i) => <i key={i} style={{ height: h, ["--d" as string]: `${0.3 + i * 0.1}s` }} />)}</div>
        </Card>
      </It>
      <It x={560} y={410} s={1} a="fade" d={0.6} step={st}><div className="st-arrow">→</div></It>
      <It x={650} y={215} s={2} a="drop" step={st}><Turbine /></It>
      <It x={500} y={650} w={540} s={2} a="fade" d={0.3} step={st}>
        <div className="st-org">Omterra<small>{t("formerly")} Siemens Gamesa · Siemens Energy</small></div>
      </It>
      <It x={1000} y={230} w={500} s={3} a="right" step={st}>
        <Card>
          <div className="st-yr">{t("Digitalization Developer")}</div><h3>{t("Self-service and automation")}</h3>
          {[t("Onboarding"), t("Access management"), t("Offboarding")].map((name, i) => (
            <div key={name} className="st-toggle" style={{ ["--d" as string]: `${0.4 + i * 0.25}s` }}><span>{name}</span><i /></div>
          ))}
        </Card>
      </It>
      <It x={100} y={782} s={4} a="pop" step={st}><div className="st-mdtag">.md</div></It>
      <It x={245} y={770} w={1255} s={4} d={0.15} step={st}>
        <div className="st-cap" style={{ textAlign: "left" }}>{tx("Documentation and design guidelines, <e>for people and for AI tools.</e>", mark)}</div>
      </It>
    </>),
  },
  {
    steps: 2, times: [2500, 4500, 5000], render: (st) => (<>
      <Head k={C[6].kicker} t={C[6].title} step={st} />
      {OWN.map((id, i) => (
        <It key={id} x={90 + (i % 3) * 380} y={235 + Math.floor(i / 3) * 312} w={340} s={1 + Math.floor(i / 3)} a="pop" d={(i % 3) * 0.15} step={st}>
          <Tile id={id} />
        </It>
      ))}
      <It x={1275} y={235} a="pop" d={0.2} step={st}><Float cls="st-float st-tilt"><D20 /></Float></It>
      <It x={1260} y={540} w={260} s={2} a="right" d={0.45} step={st}>
        <div className="st-stack"><div className="st-yr">{t("Interests")}</div><Pill c={K.lav}>{t("Fantasy")}</Pill><Pill c={K.sky}>{t("Science fiction")}</Pill><Pill c={K.peach}>{t("Games")}</Pill><Pill c={K.green}>{t("Botany")}</Pill></div>
      </It>
    </>),
  },
  {
    steps: 1, times: [2500, 0], render: (st, { done }) => (<>
      <It x={110} y={220} a="fade" step={st}><div className="st-kick">{C[7].kicker}</div></It>
      <It x={110} y={265} w={900} d={0.1} step={st}><div className="st-hero" style={{ fontSize: 112, whiteSpace: "normal" }}>{tx("Let’s build <s>something.</s>", mark)}</div></It>
      <It x={110} y={520} w={900} s={1} step={st}>
        <div className="st-row" style={{ justifyContent: "flex-start" }}><Pill c={K.lav}>{t("Structured")}</Pill><Pill c={K.green}>{t("Practical")}</Pill><Pill c={K.sky}>{t("Reliable")}</Pill><Pill c={K.peach}>{t("Team player")}</Pill></div>
      </It>
      <It x={110} y={640} w={960} s={1} d={0.25} step={st}>
        <div className="st-actions" onClick={(e) => e.stopPropagation()}>
          <a className="st-btn primary" href="#/projects" onClick={(e) => { e.preventDefault(); done(); }}>{t("See my projects")}{" "}<ArrowRight size={28} /></a>
          <a className="st-btn" href={profile.cv} download><Download size={26} />{" "}{t("Download CV")}</a>
          <a className="st-btn" href={`mailto:${profile.email}`}><Mail size={26} />{" "}{t("Email me")}</a>
        </div>
      </It>
      <It x={1080} y={250} a="pop" d={0.2} step={st}><Float><Orbit size={380} /></Float></It>
    </>),
  },
];

// How long the whole presentation plays, to the nearest half minute ("1½ min").
const HALVES = Math.max(1, Math.round(S.reduce((sum, s) => sum + s.times.reduce((a, b) => a + b, 0), 0) / 30000));
const LEN = `${Math.floor(HALVES / 2) || ""}${HALVES % 2 ? "½" : ""} min`;

/* ───────────────────────────── Player ───────────────────────────── */
function useFit(ref: RefObject<HTMLDivElement | null>) {
  const [k, setK] = useState(0.5);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => setK(Math.min(el.clientWidth / 1600, el.clientHeight / 900));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return k;
}

function useMedia(query: string) {
  const [on, setOn] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const change = () => setOn(mq.matches);
    change();
    mq.addEventListener("change", change);
    return () => mq.removeEventListener("change", change);
  }, [query]);
  return on;
}

const exitFull = async () => {
  if (document.fullscreenElement) await document.exitFullscreen().catch(() => undefined);
};

const STARS = Array.from({ length: 60 }).map((_, i) => {
  const r = (n: number) => ((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1;
  return { x: r(1) * 1600, y: r(2) * 900, s: 2 + r(3) * 3.5, d: r(4) * 4 };
});

function Stage({ scene, step, ctx, children }: { scene: number; step: number; ctx: Ctx; children?: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const k = useFit(wrap);
  return (
    <div className="st-wrap" ref={wrap}>
      <div className="st-stage" style={{ transform: `translate(-50%, -50%) scale(${k})` }}>
        {STARS.map((s, i) => <i key={i} className="st-star" style={{ left: s.x, top: s.y, width: s.s, height: s.s, ["--fd" as string]: `${s.d}s` }} />)}
        <section key={ctx.poster ? "poster" : scene} className="st-scene" aria-label={C[scene].title}>
          {S[scene].render(step, ctx)}
        </section>
      </div>
      {children}
    </div>
  );
}

/* The same story as plain text: the default on phones, and one click away on bigger screens. */
function StoryText({ onPlay, onProjects }: { onPlay: () => void; onProjects: () => void }) {
  const end = C.length - 1;
  return (
    <div className="st-text">
      <div className="st-text-top">
        <span>{tn(C.length, "{n} chapter|{n} chapters")}</span>
        <button type="button" className="button" onClick={onPlay}><Play size={15} /> {t("Watch the presentation")} · {LEN}</button>
      </div>
      <ol className="st-tl">
        {C.map((c, i) => (
          <li key={c.title}>
            <div className="st-tl-kick">{c.kicker}</div>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
            {c.projects && (
              <div className="st-tl-work">
                {c.projects.map((id) => {
                  const p = project(id);
                  return (
                    <a key={id} href={"#/project/" + id}>
                      <img src={p.thumb} alt="" loading="lazy" decoding="async" />
                      <span>{p.title}</span>
                    </a>
                  );
                })}
              </div>
            )}
            {i === end && (
              <div className="st-tl-actions">
                <a className="button primary" href="#/projects" onClick={(e) => { e.preventDefault(); onProjects(); }}>{t("See my projects")}{" "}<ArrowRight size={16} /></a>
                <a className="button" href={profile.cv} download><Download size={16} />{" "}{t("Download CV")}</a>
                <a className="button" href={`mailto:${profile.email}`}><Mail size={16} />{" "}{t("Email me")}</a>
              </div>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Story({ onFinish }: { onFinish: () => void }) {
  const narrow = useMedia("(max-width: 700px)");
  const reduce = useMedia("(prefers-reduced-motion: reduce)");
  const [pick, setPick] = useState<"show" | "text" | null>(null);
  const mode = pick ?? (narrow ? "text" : "show");
  const [playing, setPlaying] = useState(false);
  const [auto, setAuto] = useState(false);
  const [si, setSi] = useState(0);
  const [st, setSt] = useState(0);
  const [full, setFull] = useState(false);
  const [seen, setSeen] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const last = S.length - 1;
  const atEnd = si === last && st === S[last].steps;
  const running = playing && auto && !atEnd && seen;

  const next = useCallback(() => {
    if (st < S[si].steps) setSt(st + 1);
    else if (si < last) { setSi(si + 1); setSt(0); }
  }, [si, st, last]);
  const prev = useCallback(() => {
    if (st > 0) setSt(st - 1);
    else if (si > 0) { setSi(si - 1); setSt(S[si - 1].steps); }
  }, [si, st]);
  const toggle = useCallback(() => { if (!atEnd) setAuto((a) => !a); }, [atEnd]);

  // Plays by itself, unless the visitor asked the system for less motion: then it waits for Play.
  const start = () => { setSi(0); setSt(0); setPlaying(true); setAuto(!reduce); };
  const replay = () => { setSi(0); setSt(0); setAuto(true); };
  const done = async () => { await exitFull(); setPlaying(false); setAuto(false); onFinish(); };
  const toText = async () => { await exitFull(); setAuto(false); setPick("text"); };
  const bringIn = useRef(false);
  const toShow = () => { bringIn.current = true; setPick("show"); start(); };
  const toggleFull = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await root.current?.requestFullscreen();
    } catch { setFull(false); }
  };

  // Arrows step through; space pauses and plays, unless a button or link has the focus.
  useEffect(() => {
    if (!playing || mode !== "show") return;
    const key = (e: KeyboardEvent) => {
      const r = root.current, el = document.activeElement;
      if (!r || !(el instanceof HTMLElement) || !r.contains(el)) return;
      if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); next(); }
      else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); prev(); }
      else if (e.key === " " && !el.closest("a, button")) { e.preventDefault(); toggle(); }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [playing, mode, next, prev, toggle]);

  useEffect(() => {
    const fs = () => setFull(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", fs);
    return () => document.removeEventListener("fullscreenchange", fs);
  }, []);

  // The presentation holds while it is mostly scrolled out of view.
  useEffect(() => {
    const el = root.current;
    if (!el || !playing) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, [playing, mode]);

  // Focus the player when it starts; coming from the text version, also scroll it fully into view.
  useEffect(() => {
    if (!playing || mode !== "show") return;
    root.current?.focus({ preventScroll: true });
    if (bringIn.current) {
      bringIn.current = false;
      root.current?.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
    }
  }, [playing, mode, reduce]);

  // Fetch the project covers early, so they are ready when their chapter comes up.
  useEffect(() => {
    if (!playing) return;
    for (const src of STAGE_COVERS) { const im = new Image(); im.src = src; }
  }, [playing]);

  if (mode === "text") return <StoryText onPlay={toShow} onProjects={onFinish} />;

  return (
    <div className={"st-root" + (full ? " is-full" : "")} ref={root} tabIndex={-1} aria-label={t("My story, a presentation in {n} chapters", { n: S.length })}>
      {playing ? (
        <div className="st-click" onClick={toggle}>
          <Stage scene={si} step={st} ctx={{ poster: false, done }}>
            {!atEnd && (
              <i key={`${si}.${st}`} className={"st-prog" + (running ? "" : " held")} style={{ animationDuration: `${S[si].times[st]}ms` }} onAnimationEnd={next} aria-hidden="true" />
            )}
            {!auto && !atEnd && <span className="st-paused" aria-hidden="true"><Pause size={13} />{" "}{t("Paused")}</span>}
          </Stage>
        </div>
      ) : (
        <button type="button" className="st-poster" onClick={start} aria-label={t("Play the presentation, about {time}", { time: LEN })}>
          <Stage scene={0} step={S[0].steps} ctx={{ poster: true, done }} />
        </button>
      )}

      <div className="st-bar">
        {playing ? (
          <>
            <button type="button" onClick={prev} disabled={si === 0 && st === 0} aria-label={t("Previous step")}><ArrowLeft size={16} />{" "}{t("Back")}</button>
            {atEnd ? (
              <button type="button" className="st-main" onClick={replay}><RotateCcw size={16} />{" "}{t("Replay")}</button>
            ) : (
              <button type="button" className="st-main" onClick={toggle}>{auto ? <><Pause size={16} />{" "}{t("Pause")}</> : <><Play size={16} />{" "}{t("Play")}</>}</button>
            )}
            <button type="button" onClick={next} disabled={atEnd} aria-label={t("Next step")}>{t("Next")}{" "}<ArrowRight size={16} /></button>
            <div className="st-dots" role="tablist" aria-label={t("Chapters")}>
              {S.map((_, i) => (
                <button key={i} type="button" role="tab" aria-selected={i === si} aria-label={`${i + 1}. ${C[i].title}`} title={`${i + 1}. ${C[i].title}`}
                  className={i === si ? "cur" : i < si ? "done" : ""} onClick={() => { setSi(i); setSt(0); }} />
              ))}
            </div>
            <span className="st-count">{si + 1} / {S.length}</span>
            <button type="button" onClick={toText} title={t("Read as text")}><FileText size={16} />{" "}{t("Text")}</button>
            {document.fullscreenEnabled && (
              <button type="button" onClick={toggleFull} aria-label={t("Toggle full screen")}>{full ? <Minimize size={16} /> : <Maximize size={16} />}</button>
            )}
          </>
        ) : (
          <>
            <span className="st-hint">{tn(S.length, "{n} chapter|{n} chapters")} · {t("about {time} · plays by itself, click to pause", { time: LEN })}</span>
            <button type="button" onClick={toText}><FileText size={16} />{" "}{t("Read as text")}</button>
          </>
        )}
      </div>
    </div>
  );
}
