import { site } from "@/content/site";
import s from "./CreatorStrip.module.css";

type Item = (typeof site.creatorStrip.items)[number];

function Tile({ item, copy }: { item: Item; copy?: boolean }) {
  return (
    <li aria-hidden={copy || undefined} className={s.tile} style={{ "--from": item.from, "--to": item.to } as React.CSSProperties}>
      <span className={s.bar} aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span className={s.photo} aria-hidden="true">
        <span className={s.sun} />
        <span className={s.hill} />
        <span className={s.tag}>{item.tagline}</span>
      </span>
      <span className={s.caption}>{item.kind}</span>
    </li>
  );
}

/**
 * A slowly scrolling strip of colourful, illustrative creator-site designs
 * (drawn in CSS, made up). Pauses on hover; with reduced motion it's a
 * static row you can scroll sideways.
 */
export function CreatorStrip() {
  const c = site.creatorStrip;
  return (
    <section className={`${s.strip} on-dark`} aria-labelledby="creator-strip-title">
      <div className={s.head}>
        <h2 id="creator-strip-title" className={s.label}>
          <span className={s.dot} aria-hidden="true" />
          {c.label}
        </h2>
        <p className={s.note}>{c.note}</p>
      </div>
      <div className={s.viewport}>
        <ul className={s.track}>
          {c.items.map((item) => (
            <Tile key={item.kind} item={item} />
          ))}
          {/* Second copy for a seamless loop; hidden from assistive tech. */}
          {c.items.map((item) => (
            <Tile key={`${item.kind}-2`} item={item} copy />
          ))}
        </ul>
      </div>
    </section>
  );
}
