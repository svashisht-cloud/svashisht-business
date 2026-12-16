import { site } from "@/content/site";
import { Spotlight } from "./Spotlight";
import { Label } from "./Label";
import { StepCounter } from "./StepCounter";
import sp from "./Split.module.css";
import s from "./Process.module.css";
import { accent } from "./Accent";
import { Fold } from "./Fold";
import { ProcessBuild } from "./ProcessBuild";

export function Process() {
  const p = site.process;
  return (
    <section id="process" className={`${sp.row} ${s.row}`} aria-labelledby="process-title">
      {/* Background goes from cool (first call) to warm (handoff) as the steps scroll by. */}
      <div className={`${sp.pin} ${s.pin} on-dark spec`} data-progress>
        <span className={s.cool} aria-hidden="true" />
        <span className={s.warm} aria-hidden="true" />
        <span className={s.grain} aria-hidden="true" />
        <Spotlight />
        <div className={sp.pinTop}>
          <Label title={p.label} tone="dark" />
          <StepCounter trackId="process-track" total={p.steps.length} line={40} className={`${sp.counter} ${s.counter}`} />
        </div>
        <div className={`${sp.pinBody} ${s.pinBody}`}>
          <h2 id="process-title" className={`${s.heading} reveal-mask`}>
            {accent(p.heading)}
          </h2>
          <p className={s.intro}>{p.intro}</p>
          {/* A site that builds itself, one stage per step. */}
          <ProcessBuild domain="kairivers.com" />
          {/* When each step happens; lights up as the steps scroll by (--progress). */}
          <div className={s.timeline}>
            <p className={s.tlLabel}>{p.timelineLabel}</p>
            <ol className={s.tl} style={{ "--n": p.steps.length } as React.CSSProperties}>
              {p.steps.map((st, i) => (
                <li key={st.n} style={{ "--i": i } as React.CSSProperties}>
                  <span className={s.tlDot} aria-hidden="true" />
                  <span className={s.tlWhen}>{st.when}</span>
                </li>
              ))}
            </ol>
            <p className={s.tlNote}>{p.timelineNote}</p>
          </div>
        </div>
      </div>
      <ol id="process-track" className={`${sp.track} ${s.track} on-dark spec reveal-seq`}>
        {p.steps.map((st, i) => (
          <li
            key={st.n}
            data-step={i + 1}
            className={`${sp.item} ${sp.itemCompact} ${s.step}`}
            style={{ "--t": p.steps.length > 1 ? i / (p.steps.length - 1) : 0 } as React.CSSProperties}
          >
            <span className={s.n}>
              {st.n} <span className={s.when}>· {st.when}</span>
            </span>
            {/* Phones: tap a title to read its step. */}
            <Fold head={st.title} headClass={s.title} className={s.fold}>
              <p className={s.text}>{st.text}</p>
            </Fold>
          </li>
        ))}
      </ol>
    </section>
  );
}
