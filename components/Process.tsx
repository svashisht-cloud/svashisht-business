import { site } from "@/content/site";
import { Label } from "./Label";
import { StepCounter } from "./StepCounter";
import sp from "./Split.module.css";
import s from "./Process.module.css";

export function Process() {
  const p = site.process;
  return (
    <section id="process" className={sp.row} aria-labelledby="process-title">
      <div className={`${sp.pin} ${s.pin} on-dark spec`}>
        <div className={sp.pinTop}>
          <Label n="06" title={p.label} tone="dark" />
          <StepCounter trackId="process-track" total={p.steps.length} className={`${sp.counter} ${s.counter}`} />
        </div>
        <div className={sp.pinBody}>
          <h2 id="process-title" className={`${s.heading} reveal-mask`}>
            {p.heading}
          </h2>
          <p className={s.intro}>{p.intro}</p>
        </div>
      </div>
      <ol id="process-track" className={`${sp.track} ${s.track} on-dark spec reveal-seq`}>
        {p.steps.map((st, i) => (
          <li key={st.n} data-step={i + 1} className={`${sp.item} ${sp.itemCompact}`}>
            <span className={s.n}>{st.n}</span>
            <h3 className={s.title}>{st.title}</h3>
            <p className={s.text}>{st.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
