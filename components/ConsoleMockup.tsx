import { site, type Tone } from "@/content/site";
import s from "./ConsoleMockup.module.css";

const tone: Record<Tone, string> = { ink: s.ink, amber: s.amber, green: s.green, light: s.green };

/** Illustrative inventory console. Made-up data, not a real product screenshot. */
export function ConsoleMockup() {
  const c = site.howIWork.console;
  return (
    <figure className={s.console}>
      <figcaption className="sr-only">Illustrative mockup of an inventory console with sample data.</figcaption>
      <div aria-hidden="true">
        <div className={s.bar}>
          <span className={s.dots}>
            <span className={s.dot} style={{ background: "#F87171" }} />
            <span className={s.dot} style={{ background: "#FBBF24" }} />
            <span className={s.dot} style={{ background: "#4ADE80" }} />
            <span className={s.title}>{c.title}</span>
          </span>
          <span className={s.live}>● Live</span>
        </div>
        <div className={s.body}>
          <div className={s.metrics}>
            {c.metrics.map((m) => (
              <div key={m.k} className={s.metric}>
                <div className={`${s.value} ${tone[m.tone]}`}>{m.v}</div>
                <div className={s.key}>{m.k}</div>
              </div>
            ))}
          </div>
          <div className={s.chart}>
            {c.bars.map((h, i) => (
              <div key={i} className={`${s.col} ${i >= c.highlightFrom ? s.hot : ""}`} style={{ height: `${h}%` }} />
            ))}
          </div>
          <div className={s.pipeline}>
            {c.pipeline.map((step, i) => (
              <span key={step} className={s.pipeItem}>
                <span className={`${s.step} ${i === c.pipelineActive ? s.active : ""}`}>{step}</span>
                {i < c.pipeline.length - 1 && <span className={s.dash}>——</span>}
              </span>
            ))}
          </div>
        </div>
        <p className={s.fig}>Fig. 02 — Inventory console · illustrative</p>
      </div>
    </figure>
  );
}
