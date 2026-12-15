"use client";

import { useState } from "react";
import s from "./Building3D.module.css";

/* Made-up floor plan for the realtor mockup (the legend lists the top floor first). */
const FLOORS = [
  { n: 1, title: "Lobby + café", detail: "2,400 sq ft", sqft: "2,400" },
  { n: 2, title: "2 units", detail: "1,050 sq ft each", sqft: "1,050" },
  { n: 3, title: "2 units", detail: "1,080 sq ft each", sqft: "1,080" },
  { n: 4, title: "2 units", detail: "1,120 sq ft each", sqft: "1,120" },
  { n: 5, title: "Penthouse", detail: "2,150 sq ft · terrace", sqft: "2,150" },
];

/**
 * A small building drawn with CSS 3D transforms: five stacked floors that
 * slowly turn. Hover or tap a floor (or its legend row) to pull it out and
 * see its size. Sits inside the decorative mockup, so it is not focusable.
 */
export function Building3D() {
  const [active, setActive] = useState(4);
  const f = FLOORS.find((x) => x.n === active) ?? FLOORS[3];

  return (
    <div className={s.wrap}>
      <div className={s.stage}>
        <div className={s.ground} />
        <div className={s.scene}>
          {FLOORS.map((x, i) => (
            <div
              key={x.n}
              className={s.floor}
              data-on={x.n === active || undefined}
              style={{ "--i": i } as React.CSSProperties}
              onMouseEnter={() => setActive(x.n)}
              onClick={() => setActive(x.n)}
            >
              <i className={s.top} />
              <i className={s.front} />
              <i className={s.back} />
              <i className={s.left} />
              <i className={s.right} />
            </div>
          ))}
        </div>
      </div>
      <div className={s.info}>
        <span className={s.card}>
          <small>Floor {f.n}</small>
          <b>{f.title}</b>
          <small>{f.detail}</small>
        </span>
        <span className={s.legend}>
          {[...FLOORS].reverse().map((x) => (
            <span
              key={x.n}
              className={s.row}
              data-on={x.n === active || undefined}
              onMouseEnter={() => setActive(x.n)}
              onClick={() => setActive(x.n)}
            >
              <small>F{x.n}</small>
              <small>{x.sqft}</small>
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}
