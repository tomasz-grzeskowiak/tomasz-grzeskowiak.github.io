import { Fragment } from "react";
import type { DeepDive } from "../data";
import { iconFor } from "./icons";

// Tier-by-tier system diagram with the protocol on each connection.
export default function SystemDiagram({ diagram, color }: { diagram: DeepDive["diagram"]; color: string }) {
  return (
    <div className={"sysdiagram " + color} role="img" aria-label={diagram.nodes.map((n) => n.title).join(" → ")}>
      <div className="sd-grid" style={{ ["--n" as string]: diagram.nodes.length }}>
        {diagram.nodes.map((n, i) => {
          const Icon = iconFor(n.icon);
          return (
            <Fragment key={n.title}>
              <div className="sd-node">
                <span className="sd-tier">{n.tier}</span>
                <span className="sd-icon"><Icon size={22} strokeWidth={1.6} /></span>
                <strong>{n.title}</strong>
                <ul>
                  {n.parts.map((part) => (
                    <li key={part}>{part}</li>
                  ))}
                </ul>
              </div>
              {i < diagram.links.length && (
                <div className="sd-link" aria-hidden="true">
                  <span className="sd-line" />
                  <span className="sd-proto">{diagram.links[i]}</span>
                  <span className="sd-line" />
                </div>
              )}
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}
