import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import { ArrowLeft, ArrowRight, Maximize, Minimize, Play } from "lucide-react";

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

function Box({ w, h, c, dc, label }: { w: number; h: number; c: string; dc: string; label?: string }) {
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
      <rect width={w} height={h} rx={Math.min(24, h * 0.22)} fill={c} />
      <rect width={w} height={Math.max(14, h * 0.14)} rx={Math.max(7, h * 0.07)} fill={dc} />
      <Eyes cx={w / 2} cy={h * 0.52} g={Math.min(34, w * 0.22)} r={Math.min(9, h * 0.07 + 3)} />
      <Smile cx={w / 2} cy={h * 0.52 + 20} w={Math.min(20, w * 0.12)} />
      {label && <text x={w / 2} y={h - 12} textAnchor="middle" fontSize="15" fontWeight="800" fill={K.ink} opacity=".75">{label}</text>}
    </svg>
  );
}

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
function Pot() {
  return (
    <svg width="260" height="340" viewBox="0 0 260 340" aria-hidden="true">
      <path d="M130 170 C 128 120, 126 80, 132 30" stroke="#2f6b3a" strokeWidth="7" fill="none" strokeLinecap="round" />
      {[[92, 105, -35], [172, 80, 30], [98, 50, -20], [160, 135, 40], [136, 22, 5]].map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y} rx="44" ry="21" fill={i % 2 ? K.greenD : K.green} transform={`rotate(${r} ${x} ${y})`} />
      ))}
      <rect x="28" y="168" width="204" height="26" rx="9" fill="#6b7077" />
      <path d="M38 190 L222 190 L202 320 Q200 332 188 332 L72 332 Q60 332 58 320 Z" fill="#5b6066" />
      {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={52 + i * 12.5} y1="196" x2={62 + i * 10.5} y2="326" stroke="#4a4f55" strokeWidth="3" />)}
      <rect x="95" y="240" width="70" height="66" rx="10" fill="#2d3135" />
      <rect x="99" y="268" width="62" height="34" rx="7" fill="#3fbf7a" className="st-water" />
    </svg>
  );
}
function Waves() {
  return (
    <svg width="120" height="180" viewBox="0 0 120 180" aria-hidden="true">
      {[30, 52, 74].map((r, k) => (
        <path key={r} d={`M20 ${90 - r} A ${r} ${r} 0 0 1 20 ${90 + r}`} stroke={K.green} strokeWidth="7" fill="none" strokeLinecap="round" className="st-wave" style={{ ["--fd" as string]: `${k * 0.35}s` }} />
      ))}
    </svg>
  );
}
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

/* ───────────────────────────── Scenes ───────────────────────────── */
type Scene = { name: string; steps: number; render: (step: number) => ReactNode };
const chapters = [
  { y: "2011", t: "Science" }, { y: "2019", t: "Enterprise IT" }, { y: "2024", t: "Denmark & VIA" },
  { y: "2026", t: "Industry" }, { y: "Now", t: "What's next" },
];

const S: Scene[] = [
  {
    name: "Hello", steps: 2, render: (st) => (<>
      <It x={110} y={190} a="fade" step={st}><div className="st-kick">A personal introduction</div></It>
      <It x={110} y={235} d={0.1} step={st}><div className="st-hero">Hi, I’m <span>Tomasz.</span></div></It>
      <It x={110} y={420} d={0.25} step={st}><div className="st-sub">Data · AI · Enterprise automation</div></It>
      <It x={110} y={500} s={1} step={st}>
        <div className="st-row"><Pill>Science background</Pill><Pill>Enterprise IT</Pill><Pill>Software engineering</Pill></div>
      </It>
      <It x={1080} y={150} a="pop" d={0.2} step={st}><Float><Orbit size={400} /></Float></It>
      <It x={110} y={640} w={1380} s={2} a="fade" step={st}>
        <div className="st-chapters">
          {chapters.map((c, i) => (
            <div key={c.t} className="st-ch" style={{ ["--d" as string]: `${0.15 + i * 0.12}s` }}>
              <span className="st-ch-dot">{c.y}</span><span>{c.t}</span>
            </div>
          ))}
        </div>
      </It>
    </>),
  },
  {
    name: "Science and people", steps: 3, render: (st) => (<>
      <Head k="Chapter 1 · Where it started" t="From science to people" step={st} />
      <It x={120} y={300} a="pop" step={st}><Float><Flask /></Float></It>
      <It x={360} y={300} a="pop" d={0.15} step={st}><Float fd={0.8}><Helix /></Float></It>
      <It x={330} y={640} s={2} a="pop" step={st}><Float fd={0.4}><Heart /></Float></It>
      <It x={760} y={260} w={740} s={1} a="right" step={st}>
        <Card><div className="st-yr">2011–2016</div><h3>BEng Biotechnology</h3><p>Analytical thinking and complex biological systems.</p></Card>
      </It>
      <It x={760} y={450} w={740} s={2} a="right" step={st}>
        <Card><div className="st-yr">2013–2020</div><h3>Massage therapy · MSc Physiotherapy</h3><p>Working with people, and seeing problems from their side.</p></Card>
      </It>
      <It x={760} y={650} w={740} s={3} step={st}>
        <div className="st-cap">Complex systems first, <em>then the human side of problems.</em></div>
      </It>
    </>),
  },
  {
    name: "Enterprise IT", steps: 3, render: (st) => (<>
      <Head k="Chapter 2 · 2019–2022" t="SQL Server DBA at Atos" step={st} />
      <It x={140} y={250} a="drop" step={st}><Rack /></It>
      <It x={560} y={270} s={1} a="pop" step={st}><Stat v="~500" l="SQL Server instances in the environment I supported" /></It>
      <It x={1030} y={270} s={2} a="pop" step={st}><Stat v="12 TB+" l="the largest databases I looked after" /></It>
      <It x={560} y={560} s={3} a="pop" step={st}><Stat v="24/7" l="on-call rotations for production systems" /></It>
      <It x={1030} y={580} w={470} s={3} a="right" d={0.2} step={st}>
        <div className="st-row"><Pill>Always On</Pill><Pill>Migrations</Pill><Pill>Backup & recovery</Pill><Pill>Performance</Pill><Pill>SSIS / SSRS</Pill></div>
      </It>
    </>),
  },
  {
    name: "Denmark and VIA", steps: 3, render: (st) => (<>
      <Head k="Chapter 3 · A new chapter" t="Back to university, in Denmark" step={st} />
      <It x={0} y={0} s={1} a="fade" step={st} z={0}>
        <svg width="1600" height="900" aria-hidden="true">
          <path id="flight" d="M330 650 C 420 430, 640 380, 760 330" stroke="rgba(255,255,255,.45)" strokeWidth="5" strokeDasharray="4 14" strokeLinecap="round" fill="none" />
          <circle r="11" fill={K.peach}><animateMotion dur="2.6s" repeatCount="indefinite" path="M330 650 C 420 430, 640 380, 760 330" /></circle>
        </svg>
      </It>
      <It x={250} y={660} s={1} a="pop" step={st}><div className="st-place"><span style={{ background: K.coral }} />Poland</div></It>
      <It x={700} y={270} s={1} a="pop" d={0.4} step={st}><div className="st-place"><span style={{ background: K.sky }} />Denmark</div></It>
      <It x={980} y={250} s={2} a="drop" step={st}><Float><Cap /></Float></It>
      <It x={900} y={450} w={600} s={2} a="right" d={0.2} step={st}>
        <Card><div className="st-yr">2024–2028 (expected)</div><h3>BEng Software Engineering</h3><p>VIA University College, Horsens</p></Card>
      </It>
      <It x={900} y={650} w={600} s={3} a="pop" step={st}>
        <div className="st-row" style={{ justifyContent: "flex-start" }}><Pill c={K.green}>Specialisation: Machine Learning & AI Engineering</Pill></div>
      </It>
    </>),
  },
  {
    name: "Learning by building", steps: 3, render: (st) => (<>
      <Head k="Chapter 4 · Learning by building" t="Every semester, a bigger system" step={st} />
      {[["VIA Pets", K.peach, K.peachD], ["VIA Hotel", K.sky, K.skyD], ["VIA Calendar", K.lav, K.lavD]].map(([n, c, dc], i) => (
        <It key={n} x={110 + i * 210} y={560 - i * 110} s={1} a="drop" d={i * 0.15} step={st}>
          <Float fd={i * 0.5}><Box w={170} h={130} c={c} dc={dc} label={n} /></Float>
        </It>
      ))}
      <It x={110} y={730} w={700} s={1} a="fade" d={0.5} step={st}><div className="st-note">Java → client/server → distributed C# + Java with gRPC</div></It>
      <It x={860} y={300} s={2} a="pop" step={st}><Float><Pot /></Float></It>
      <It x={1110} y={340} s={2} a="fade" d={0.4} step={st}><Waves /></It>
      <It x={1240} y={300} w={280} s={2} a="right" d={0.5} step={st}>
        <Card><div className="st-yr">2026 · Plantify</div><h3>Smart pot</h3><p>Sensors, MQTT, .NET, gRPC and machine learning.</p></Card>
      </It>
      <It x={860} y={700} w={660} s={3} step={st}>
        <div className="st-row" style={{ justifyContent: "flex-start" }}><Pill c={K.green}>IoT</Pill><Pill c={K.sky}>Backend</Pill><Pill c={K.lav}>Machine learning</Pill><Pill c={K.peach}>Scrum Master</Pill></div>
      </It>
    </>),
  },
  {
    name: "Industry", steps: 3, render: (st) => (<>
      <Head k="Chapter 5 · 2026" t="From university to industry" step={st} />
      <It x={100} y={280} w={420} s={1} a="left" step={st}>
        <Card>
          <div className="st-yr">Recruitment case</div><h3>Power BI reporting</h3>
          <div className="st-bars">{[60, 90, 45, 110, 80, 130].map((h, i) => <i key={i} style={{ height: h, ["--d" as string]: `${0.3 + i * 0.1}s` }} />)}</div>
        </Card>
      </It>
      <It x={560} y={430} s={1} a="fade" d={0.6} step={st}><div className="st-arrow">→</div></It>
      <It x={650} y={240} s={2} a="drop" step={st}><Turbine /></It>
      <It x={500} y={680} w={540} s={2} a="fade" d={0.3} step={st}>
        <div className="st-org">Omterra<small>formerly Siemens Gamesa · Siemens Energy</small></div>
      </It>
      <It x={1000} y={260} w={500} s={3} a="right" step={st}>
        <Card>
          <div className="st-yr">Digitalization Developer</div><h3>Self-service and automation</h3>
          {["Onboarding", "Access management", "Offboarding"].map((t, i) => (
            <div key={t} className="st-toggle" style={{ ["--d" as string]: `${0.4 + i * 0.25}s` }}><span>{t}</span><i /></div>
          ))}
        </Card>
      </It>
    </>),
  },
  {
    name: "Beyond code", steps: 2, render: (st) => (<>
      <Head k="Chapter 6 · Beyond writing code" t="Making solutions easy to use and maintain" step={st} />
      {[0, 1, 2].map((i) => (
        <It key={i} x={170 + i * 34} y={300 + i * 20} a="drop" d={i * 0.12} step={st} z={i}>
          <div className="st-page">{[140, 110, 150, 90, 130, 100].map((w, k) => <i key={k} style={{ width: w }} />)}</div>
        </It>
      ))}
      <It x={540} y={330} s={0} a="fade" d={0.5} step={st}><div className="st-mdtag">.md</div></It>
      <It x={860} y={290} s={1} a="pop" step={st}>
        <Card w={260} style={{ textAlign: "center" }}><div className="st-aa">Aa</div><p>Design guidelines</p></Card>
      </It>
      {[K.lav, K.green, K.peach, K.sky].map((c, i) => (
        <It key={c} x={1160 + i * 22} y={280 + i * 70} s={1} a="right" d={0.2 + i * 0.1} step={st}>
          <div className="st-swatch" style={{ background: c }} />
        </It>
      ))}
      <It x={170} y={760} w={1300} s={2} step={st}>
        <div className="st-cap" style={{ textAlign: "left" }}>Documentation for users, administrators and developers, and guidelines written <em>for people and for AI tools.</em></div>
      </It>
    </>),
  },
  {
    name: "For fun", steps: 2, render: (st) => (<>
      <Head k="Chapter 7 · Building for fun" t="Fantasy, science fiction, games and botany" step={st} />
      <It x={160} y={300} a="pop" step={st}><Float cls="st-float st-tilt"><D20 /></Float></It>
      <It x={460} y={330} a="pop" d={0.15} step={st}><Float fd={0.6}><Box w={150} h={120} c={K.green} dc={K.greenD} label="botany" /></Float></It>
      <It x={300} y={590} a="pop" d={0.3} step={st}><Float fd={1.1}><Box w={150} h={120} c={K.sky} dc={K.skyD} label="sci-fi" /></Float></It>
      <It x={860} y={260} w={600} s={1} a="right" step={st}>
        <Card>
          <div className="st-mm">Monster Manual</div>
          <div className="st-statgrid">{[["STR", 21], ["DEX", 9], ["CON", 15], ["INT", 18], ["WIS", 15], ["CHA", 18]].map(([k, v]) => <div key={k}><b>{k}</b><span>{v}</span></div>)}</div>
        </Card>
      </It>
      <It x={860} y={640} w={600} s={2} step={st}>
        <div className="st-cap" style={{ textAlign: "left" }}>A D&D bestiary connects my interests <em>with software.</em></div>
      </It>
    </>),
  },
  {
    name: "Let's build", steps: 1, render: (st) => (<>
      <It x={110} y={210} a="fade" step={st}><div className="st-kick">What drives me</div></It>
      <It x={110} y={255} w={900} d={0.1} step={st}><div className="st-hero" style={{ fontSize: 112 }}>Let’s build <span>something.</span></div></It>
      <It x={110} y={560} w={860} s={1} step={st}>
        <div className="st-row" style={{ justifyContent: "flex-start" }}><Pill c={K.lav}>Structured</Pill><Pill c={K.green}>Practical</Pill><Pill c={K.sky}>Reliable</Pill><Pill c={K.peach}>Team player</Pill></div>
      </It>
      <It x={1080} y={220} a="pop" d={0.2} step={st}><Float><Orbit size={380} /></Float></It>
    </>),
  },
];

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

const STARS = Array.from({ length: 60 }).map((_, i) => {
  const r = (n: number) => ((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1;
  return { x: r(1) * 1600, y: r(2) * 900, s: 2 + r(3) * 3.5, d: r(4) * 4 };
});

function Stage({ scene, step, playing }: { scene: number; step: number; playing: boolean }) {
  const wrap = useRef<HTMLDivElement>(null);
  const k = useFit(wrap);
  return (
    <div className="st-wrap" ref={wrap}>
      <div className="st-stage" style={{ transform: `translate(-50%, -50%) scale(${k})` }}>
        {STARS.map((s, i) => <i key={i} className="st-star" style={{ left: s.x, top: s.y, width: s.s, height: s.s, ["--fd" as string]: `${s.d}s` }} />)}
        <section key={playing ? scene : "poster"} className="st-scene" aria-label={S[scene].name}>
          {S[scene].render(step)}
        </section>
      </div>
    </div>
  );
}

export default function Story({ onFinish }: { onFinish: () => void }) {
  const [playing, setPlaying] = useState(false);
  const [si, setSi] = useState(0);
  const [st, setSt] = useState(0);
  const [full, setFull] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const last = S.length - 1;

  const next = useCallback(() => {
    if (st < S[si].steps) setSt(st + 1);
    else if (si < last) { setSi(si + 1); setSt(0); }
  }, [si, st, last]);
  const prev = useCallback(() => {
    if (st > 0) setSt(st - 1);
    else if (si > 0) { setSi(si - 1); setSt(S[si - 1].steps); }
  }, [si, st]);

  useEffect(() => {
    if (!playing) return;
    const key = (e: KeyboardEvent) => {
      if (!root.current?.contains(document.activeElement)) return;
      if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") { e.preventDefault(); next(); }
      if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); prev(); }
    };
    const fs = () => setFull(Boolean(document.fullscreenElement));
    window.addEventListener("keydown", key);
    document.addEventListener("fullscreenchange", fs);
    return () => { window.removeEventListener("keydown", key); document.removeEventListener("fullscreenchange", fs); };
  }, [playing, next, prev]);

  useEffect(() => { if (playing) root.current?.focus({ preventScroll: true }); }, [playing]);

  const toggleFull = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await root.current?.requestFullscreen();
    } catch { setFull(false); }
  };

  const start = () => { setSi(0); setSt(0); setPlaying(true); };
  const atEnd = si === last && st === S[last].steps;

  return (
    <div className={"st-root" + (full ? " is-full" : "")} ref={root} tabIndex={-1} aria-label="Interactive personal presentation">
      {playing ? (
        <div className="st-click" onClick={next}>
          <Stage scene={si} step={st} playing />
        </div>
      ) : (
        <button type="button" className="st-poster" onClick={start} aria-label="Play My Story presentation">
          <Stage scene={0} step={S[0].steps} playing={false} />
          <span className="st-play"><Play fill="currentColor" size={40} /></span>
        </button>
      )}

      <div className="st-bar">
        {playing ? (
          <>
            <button onClick={prev} disabled={si === 0 && st === 0} aria-label="Previous step"><ArrowLeft size={16} /> Back</button>
            <button onClick={next} disabled={atEnd} aria-label="Next step">Next <ArrowRight size={16} /></button>
            <div className="st-dots" role="tablist" aria-label="Chapters">
              {S.map((s, i) => (
                <button key={s.name} role="tab" aria-selected={i === si} aria-label={`${i + 1}. ${s.name}`} title={`${i + 1}. ${s.name}`}
                  className={i === si ? "cur" : i < si ? "done" : ""} onClick={() => { setSi(i); setSt(0); }} />
              ))}
            </div>
            <span className="st-count">{si + 1} / {S.length}</span>
            <button onClick={toggleFull} aria-label="Toggle full screen">{full ? <Minimize size={16} /> : <Maximize size={16} />}</button>
            {atEnd && <button className="st-explore" onClick={async () => { if (document.fullscreenElement) await document.exitFullscreen(); setPlaying(false); onFinish(); }}>Explore portfolio →</button>}
          </>
        ) : (
          <>
            <span>Click to play</span>
            <span className="st-count">{S.length} chapters · click or use the arrow keys · full screen available</span>
          </>
        )}
      </div>
    </div>
  );
}
