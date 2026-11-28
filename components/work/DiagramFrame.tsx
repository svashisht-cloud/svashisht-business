import type { ReactNode } from "react";
import d from "./Diagram.module.css";

/** Dark diagram card. role="img" + label so screen readers get one description. */
export function DiagramFrame({ tag, fig, label, children }: { tag: string; fig?: string; label: string; children: ReactNode }) {
  return (
    <div className={d.frame} role="img" aria-label={label}>
      <div className={d.dots} />
      <span className={d.tag}>{tag}</span>
      <span className={d.caption}>{fig ? `${fig} · illustrative` : "Illustrative mockup"}</span>
      <div className={d.body}>{children}</div>
    </div>
  );
}
