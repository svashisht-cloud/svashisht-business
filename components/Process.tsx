import { site } from "@/content/site";
import { Label } from "./Label";
import { StepCounter } from "./StepCounter";
import sp from "./Split.module.css";
import s from "./Process.module.css";
import { accent } from "./Accent";

export function Process() {
  const p = site.process;
  return (
    <section id="process" className={sp.row} aria-labelledby="process-title">
      {/* Background goes from cool (first call) to warm (handoff) as the steps scroll by. */}
      <div className={`${sp.pin} ${s.pin} on-dark spec`} data-progress>
        <span className={s.cool} aria-hidden="true" />
        <span className={s.warm} aria-hidden="true" />
        <span className={s.grain} aria-hidden="true" />
        <div className={sp.pinTop}>
          <Label n="06" title={p.label} tone="dark" />
          <StepCounter trackId="process-track" total={p.steps.length} className={`${sp.counter} ${s.counter}`} />
        </div>
        <div className={sp.pinBody}>
          <h2 id="process-title" className={`${s.heading} reveal-mask`}>
            {accent(p.heading)}
          </h2>
          <p className={s.intro}>{p.intro}</p>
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
            <span className={s.n}>{st.n}</span>
            <h3 className={s.title}>{st.title}</h3>
            <p className={s.text}>{st.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
