// Decorative rotating rings: a dashed orbit and two arcs turning at different speeds.
export default function Orbit({ className = "" }: { className?: string }) {
  return (
    <svg className={"orbit " + className} viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="92" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="2 7" strokeLinecap="round" />
      <g className="orbit-a">
        <circle cx="100" cy="100" r="80" fill="none" stroke="var(--accent)" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="110 393" />
      </g>
      <g className="orbit-b">
        <circle cx="100" cy="100" r="80" fill="none" style={{ stroke: "var(--accent-2)" }} strokeWidth="3.5" strokeLinecap="round" strokeDasharray="34 469" strokeDashoffset="-230" />
      </g>
    </svg>
  );
}
