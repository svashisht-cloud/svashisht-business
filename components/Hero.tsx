import { linkProps, links, site } from "@/content/site";
import { CountUp } from "./CountUp";
import { Label } from "./Label";
import { HeroDoors } from "./HeroDoors";
import { HeroRotator } from "./HeroRotator";
import s from "./Hero.module.css";

export function Hero() {
  const h = site.hero;
  return (
    <HeroDoors
      intro={
        <>
          <Label n="01" title={h.eyebrow} />
          <HeroRotator slides={h.slides} titleId="hero-title" titleClass={s.title} subClass={s.sub} />
        </>
      }
      ctas={
        <div className={s.ctas}>
          <a {...linkProps(links.booking)} className={s.primary}>
            {h.cta} <span aria-hidden="true">↗</span>
          </a>
          <a href={h.secondaryCta.href} className={s.secondary}>
            {h.secondaryCta.label} <span aria-hidden="true">↓</span>
          </a>
        </div>
      }
      proof={
        // Bottom strip: three figures (fills the panel next to the visual).
        <div className={s.proof}>
          {h.stats.map((st) => (
            <p key={st.value} className={s.stat}>
              <b>
                <CountUp value={st.value} />
              </b>
              <span>{st.label}</span>
            </p>
          ))}
        </div>
      }
    />
  );
}
