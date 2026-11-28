import { DiagramFrame } from "./DiagramFrame";
import d from "./Diagram.module.css";
import s from "./ForteDiagram.module.css";

const before = ["SQL", "Dashboards", "Stakeholders", "Forecasting"];
const found = [true, false, false, true];

/** Forte pipeline: resume + job post → match check → truthful tailoring → re-check → export. */
export function ForteDiagram({ tag, fig }: { tag: string; fig?: string }) {
  return (
    <DiagramFrame
      tag={tag}
      fig={fig}
      label="Illustrative diagram of Forte: a resume and a job post go in, the match is checked, the resume is tailored without inventing experience, the match is checked again and improves, and the result exports to PDF or DOCX."
    >
      <div className={`${s.flow} reveal-seq`}>
        <div className={s.stage}>
          <span className={d.k}>01 · Input</span>
          <div className={s.file}>
            <span className={s.fileIcon} />
            <span>
              <b>Resume</b>
              <span className={d.k}>PDF · DOCX · TXT</span>
            </span>
          </div>
          <div className={s.file}>
            <span className={`${s.fileIcon} ${s.jobIcon}`} />
            <span>
              <b>Job post</b>
              <span className={d.k}>Pasted text</span>
            </span>
          </div>
        </div>

        <span className={s.arrow}>→</span>

        <div className={s.stage}>
          <span className={d.k}>02 · Match check</span>
          <div className={s.meter}>
            <span className={d.k}>Before</span>
            <span className={s.track}>
              <span className={`${s.fill} ${s.low}`} />
            </span>
          </div>
          <div className={s.keywords}>
            {before.map((k, i) => (
              <span key={k} className={found[i] ? s.kwOn : s.kwOff}>
                {k}
              </span>
            ))}
          </div>
        </div>

        <span className={s.arrow}>→</span>

        <div className={`${s.stage} ${s.ai}`}>
          <span className={d.k}>03 · Tailor</span>
          <span className={s.spark}>
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.5l2.2 6.1 6.1 2.2-6.1 2.2-2.2 6.1-2.2-6.1-6.1-2.2 6.1-2.2Z" />
            </svg>
          </span>
          <b>Rewrites bullets for the role</b>
          <span className={s.truth}>Truthful · no invented experience</span>
        </div>

        <span className={s.arrow}>→</span>

        <div className={s.stage}>
          <span className={d.k}>04 · Re-check + export</span>
          <div className={s.meter}>
            <span className={d.k}>After</span>
            <span className={s.track}>
              <span className={`${s.fill} ${s.high}`} />
            </span>
          </div>
          <div className={s.keywords}>
            {before.map((k) => (
              <span key={k} className={s.kwOn}>
                {k}
              </span>
            ))}
          </div>
          <div className={s.exports}>
            <span>PDF ↓</span>
            <span>DOCX ↓</span>
          </div>
        </div>
      </div>
    </DiagramFrame>
  );
}
