import { linkProps, links, site } from "@/content/site";
import { Label } from "./Label";
import s from "./Hero.module.css";

const toneClass = { amber: s.amber, green: s.green, light: s.light, ink: "" } as const;

export function Hero() {
  const h = site.hero;
  return (
    <div className={s.row} data-hero>
      <section className={`${s.intro} spec`} aria-labelledby="hero-title">
        <header className={s.header}>
          <a href="#top" className={s.brand}>
            <span className={s.mark} aria-hidden="true">
              SV
            </span>
            {site.name}
          </a>
          <nav aria-label="Primary">
            <ul className={s.nav}>
              {site.nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>
                    {item.n} {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </header>

        <div className={s.body}>
        <Label n="01" title={h.eyebrow} />
        <h1 id="hero-title" className={s.title}>
          {h.headline}
        </h1>
        <p className={s.sub}>
          <b>{h.sublineLead}</b>
          {h.sublineRest}
        </p>

        <div className={s.ctas}>
          <a {...linkProps(links.booking)} className={s.primary}>
            {h.cta} <span className={s.cursor} aria-hidden="true" /> <span aria-hidden="true">↗</span>
          </a>
          <span className={s.note}>{h.ctaNote}</span>
        </div>
        </div>
      </section>

      <div className={`${s.visual} on-dark spec`}>
        <div className="dots" aria-hidden="true" />
        <div className={`${s.glow} ${s.glowA}`} aria-hidden="true" />
        <div className={`${s.glow} ${s.glowB}`} aria-hidden="true" />
        <div className={s.visualInner}>
          <span className={s.fig} aria-hidden="true">
            <span className={`${s.pulse} ${s.light}`}>●</span> {h.figLabel}
          </span>
          <div className={s.chips} aria-hidden="true">
            {h.chips.map((c, i) => (
              <span key={c.text} className={s.chip} style={{ ...c.pos, animationDelay: `${i * 2.4}s` }}>
                <span className={toneClass[c.tone]}>●</span> {c.text}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
