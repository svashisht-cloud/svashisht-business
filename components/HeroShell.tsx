import type { ReactNode } from "react";
import { CountUp } from "./CountUp";
import { HeroPointer } from "./HeroPointer";
import s from "./Hero.module.css";

/**
 * The hero row: the copy panel (intro, CTAs, proof strip) and a dark visual
 * panel beside it. `tone` picks the glow: warm (creators) or periwinkle (AI).
 * Used by the home page (live site we built) and /solutions/ai (interactive demo).
 */
export function HeroShell({
  titleId,
  intro,
  ctas,
  proof,
  visual,
  hint,
  tone,
  visualId,
}: {
  titleId: string;
  intro: ReactNode;
  ctas: ReactNode;
  proof: ReactNode;
  visual: ReactNode;
  hint: string;
  tone: "warm" | "cool";
  visualId?: string;
}) {
  return (
    <div className={s.row} data-hero>
      <section className={`${s.intro} spec`} aria-labelledby={titleId}>
        <div className={s.body}>
          {intro}
          {ctas}
        </div>
        {proof}
      </section>

      <div id={visualId} className={`${s.visual} on-dark spec`} data-tone={tone}>
        <div className="dots" aria-hidden="true" />
        <HeroPointer glowClass={s.cursorGlow} spotClass={s.spot} />
        <div className={`${s.glow} ${s.glowA}`} aria-hidden="true" />
        <div className={`${s.glow} ${s.glowB}`} aria-hidden="true" />
        {/* Warm sunset glow for creators. */}
        <div className={`${s.glow} ${s.glowA} ${s.warm}`} aria-hidden="true" />
        <div className={`${s.glow} ${s.glowB} ${s.warm} ${s.warmB}`} aria-hidden="true" />
        <div className={s.visualInner}>
          <p className={s.hint}>
            <span className={`${s.pulse} ${s.light}`} aria-hidden="true">
              ●
            </span>{" "}
            {hint}
          </p>
          <div className={s.demo}>{visual}</div>
        </div>
      </div>
    </div>
  );
}

/** The figures at the bottom of the copy panel. */
export function HeroProof({ stats }: { stats: readonly { value: string; label: string }[] }) {
  return (
    <div className={s.proof}>
      {stats.map((st) => (
        <p key={st.value} className={s.stat}>
          <b>
            <CountUp value={st.value} />
          </b>
          <span>{st.label}</span>
        </p>
      ))}
    </div>
  );
}
