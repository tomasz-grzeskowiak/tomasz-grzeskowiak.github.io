import { iconFor } from "./icons";

// Decorative project/scene illustration: dotted field, orbit, tilted tile and icon.
export default function Art({ kind, className = "" }: { kind: string; className?: string }) {
  const Icon = iconFor(kind);
  return (
    <div className={"art " + className} aria-hidden="true">
      <div className="art-dots" />
      <div className="art-orbit" />
      <div className="art-square" />
      <Icon strokeWidth={1.25} />
      <span className="art-dot" />
    </div>
  );
}
