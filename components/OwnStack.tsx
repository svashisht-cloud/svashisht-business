"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { InViewFlag } from "./InViewFlag";
import s from "./OwnStack.module.css";

type View = "us" | "them";

/**
 * Compare's exploded view: a site drawn as four stacked 3D plates (domain,
 * design, content, hosting) that spread apart when they come into view, each
 * with who owns it. The switch shows the same stack on a website builder,
 * where most layers are rented. Plates are CSS 3D; the text beside them is
 * the readable version.
 */
export function OwnStack() {
  const st = site.compare.stack;
  const [view, setView] = useState<View>("us");
  return (
    <div className={s.wrap} data-view={view}>
      <div className={s.top}>
        <p className={s.label}>{st.label}</p>
        <div className={s.switch} role="group" aria-label={st.label}>
          {(["us", "them"] as const).map((v) => (
            <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)}>
              {st.views[v]}
            </button>
          ))}
        </div>
      </div>

      <ol className={s.stack}>
        <InViewFlag />
        {st.layers.map((l, i) => {
          const side = l[view];
          const kind = view === "us" ? "yours" : side.tag === "Rented" ? "rented" : "partly";
          return (
            <li key={l.name} className={s.layer} data-layer={i} data-kind={kind} style={{ "--i": i } as React.CSSProperties}>
              <span className={s.plateBox} aria-hidden="true">
                <span className={s.plate}>
                  <Art i={i} />
                </span>
              </span>
              <span className={s.info}>
                <span className={s.name}>
                  {l.name}
                  <span className={s.tag}>{side.tag}</span>
                </span>
                <span className={s.text} aria-live="polite">
                  {side.text}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** What's drawn on each plate. */
function Art({ i }: { i: number }) {
  if (i === 0)
    return (
      <span className={s.artDomain}>
        <i />
        <b>kairivers.com</b>
      </span>
    );
  if (i === 1)
    return (
      <span className={s.artDesign}>
        <i />
        <i />
        <i />
        <i />
      </span>
    );
  if (i === 2)
    return (
      <span className={s.artContent}>
        <i />
        <i />
        <i />
        <i />
      </span>
    );
  return (
    <span className={s.artHost}>
      <i />
      <i />
      <i />
    </span>
  );
}
