import type { site } from "@/content/site";
import s from "./LiveDemo.module.css";

type Data = (typeof site)["howIWork"]["demo"]["automation"];

/* Steps: 0 trigger fires · 1–5 step n running · 6 run complete. */
export function AutomationScene({
  data,
  trigger,
  step,
  done,
  onRunAgain,
}: {
  data: Data;
  trigger: string;
  step: number;
  done: boolean;
  onRunAgain: () => void;
}) {
  return (
    <div className={s.flow}>
      <div className={s.flowHead}>
        <b>{data.name}</b>
        <span className={`${s.pill} ${done ? s.pillOk : s.pillRun}`}>{done ? "Completed" : "Running"}</span>
      </div>

      <div className={s.trigger}>
        <span className={s.bolt} aria-hidden="true">
          ⚡
        </span>
        <span>
          Trigger <code>{trigger}</code> · order #1042
        </span>
      </div>

      <ol className={s.steps}>
        {data.steps.map((st, j) => {
          const state = step > j + 1 || done ? "done" : step === j + 1 ? "run" : "wait";
          return (
            <li key={st.label} className={`${s.flowStep} ${state === "wait" ? s.waiting : ""}`}>
              <span className={state === "done" ? s.check : state === "run" ? s.spin : s.dotWait} aria-hidden="true" />
              <span className={s.stepLabel}>{st.label}</span>
              <span className={s.ms}>{state === "done" ? st.ms : ""}</span>
            </li>
          );
        })}
      </ol>

      <div className={s.flowFoot}>
        <span className={s.mutedText} aria-live="polite">
          {done ? `${data.steps.length} of ${data.steps.length} steps · ${data.total}` : "Working…"}
        </span>
        <button type="button" className={s.ghost} onClick={onRunAgain} disabled={!done}>
          ↻ Run again
        </button>
      </div>
    </div>
  );
}
