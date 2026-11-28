import type { site } from "@/content/site";
import s from "./LiveDemo.module.css";

type Data = (typeof site)["howIWork"]["demo"]["chat"];

/*
 * Steps: 0 customer asks · 1 typing · 2 tool 1 running · 3 tool 1 done, tool 2
 * running · 4 tool 2 done, typing · 5 answer + reply choices · 6 customer
 * replies, typing · 7 final answer.
 */
export function ChatScene({
  data,
  step,
  choice,
  live,
  onChoose,
}: {
  data: Data;
  step: number;
  choice: number | null;
  /** Announce new messages only once the visitor is driving, not during autoplay. */
  live: boolean;
  onChoose: (i: number) => void;
}) {
  const typing = step === 1 || step === 4 || step === 6;
  const picked = choice === null ? null : data.choices[choice];

  return (
    <div className={s.chat}>
      <div className={s.log} aria-live={live ? "polite" : "off"}>
        <p className={`${s.msg} ${s.msgUser}`}>{data.ask}</p>
        {data.tools.map(
          (t, i) =>
            step >= 2 + i && (
              <div key={t.call} className={s.tool}>
                <span className={step === 2 + i ? s.spin : s.check} aria-hidden="true" />
                <code>{t.call}</code>
                {step > 2 + i && <span className={s.toolResult}>{t.result}</span>}
              </div>
            ),
        )}
        {step >= 5 && <p className={`${s.msg} ${s.msgAgent}`}>{data.answer}</p>}
        {step >= 6 && picked && <p className={`${s.msg} ${s.msgUser}`}>{picked.label}</p>}
        {step >= 7 && picked && <p className={`${s.msg} ${s.msgAgent}`}>{picked.reply}</p>}
        {typing && (
          <span className={s.typing} aria-label="Agent is typing">
            <i />
            <i />
            <i />
          </span>
        )}
      </div>

      <div className={s.composer}>
        {step === 5 ? (
          <div className={s.choices}>
            {data.choices.map((c, i) => (
              <button key={c.label} type="button" className={s.choice} onClick={() => onChoose(i)}>
                {c.label}
              </button>
            ))}
          </div>
        ) : (
          <span className={s.placeholder} aria-hidden="true">
            Message the support agent…
          </span>
        )}
      </div>
    </div>
  );
}
