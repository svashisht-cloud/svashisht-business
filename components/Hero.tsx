import Image from "next/image";
import { linkProps, links, site } from "@/content/site";
import { Label } from "./Label";
import { HeroPointer } from "./HeroPointer";
import { LiveDemo } from "./demo/LiveDemo";
import s from "./Hero.module.css";

export function Hero() {
  const h = site.hero;
  return (
    <div className={s.row} data-hero>
      <section className={`${s.intro} spec`} aria-labelledby="hero-title">
        <div className={s.body}>
          <Label n="01" title={h.eyebrow} />
          <h1 id="hero-title" className={s.title}>
            {h.headline}
          </h1>
          <p className={s.sub}>{h.subline}</p>

          <div className={s.ctas}>
            <a {...linkProps(links.booking)} className={s.primary}>
              {h.cta} <span aria-hidden="true">↗</span>
            </a>
            <a href={h.secondaryCta.href} className={s.secondary}>
              {h.secondaryCta.label} <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        {/* Bottom strip: who you'd work with + proof (fills the panel next to the demo). */}
        <div className={s.proof}>
          <div className={s.founder}>
            <Image src={site.team.photo.src} alt="" width={88} height={88} className={s.avatar} />
            <p>
              <b>{h.founder.title}</b>
              <span>{h.founder.line}</span>
            </p>
          </div>
          {h.stats.map((st) => (
            <p key={st.value} className={s.stat}>
              <b>{st.value}</b>
              <span>{st.label}</span>
            </p>
          ))}
        </div>
      </section>

      {/* Dark panel with the interactive demo (Dashboard → AI agent → Automation). */}
      <div id="demo" className={`${s.visual} on-dark spec`}>
        <div className="dots" aria-hidden="true" />
        <HeroPointer glowClass={s.cursorGlow} spotClass={s.spot} />
        <div className={`${s.glow} ${s.glowA}`} aria-hidden="true" />
        <div className={`${s.glow} ${s.glowB}`} aria-hidden="true" />
        <div className={s.visualInner}>
          <p className={s.hint}>
            <span className={`${s.pulse} ${s.light}`} aria-hidden="true">
              ●
            </span>{" "}
            {h.demoHint}
          </p>
          <div className={s.demo}>
            <LiveDemo />
          </div>
        </div>
      </div>
    </div>
  );
}
