import s from "./AiMock.module.css";

/**
 * Illustrative AI software in a browser frame, drawn in CSS (no real
 * screenshot): an assistant answering from business data on the left, the
 * automation it sets off on the right. Decorative only; made-up data.
 */
export function AiMock() {
  return (
    <span className={s.stage}>
      <span className={s.glow} />
      <span className={s.window}>
        <span className={s.bar}>
          <span className={s.dots}>
            <i />
            <i />
            <i />
          </span>
          <span className={s.url}>ops.yourbusiness.com</span>
        </span>
        <span className={s.body}>
          {/* Assistant */}
          <span className={s.chat}>
            <span className={s.head}>
              <span className={s.orb} />
              <b>Ops assistant</b>
            </span>
            <span className={`${s.msg} ${s.user}`}>Which items run out this week?</span>
            <span className={s.tool}>
              <span className={s.check}>✓</span> check_inventory()
            </span>
            <span className={`${s.msg} ${s.ai}`}>
              3 items run low by Friday. I&apos;ve drafted the reorders for you.
              <span className={s.lines}>
                <i />
                <i />
              </span>
            </span>
            <span className={s.input}>
              <i />
              <span className={s.send}>↑</span>
            </span>
          </span>

          {/* Automation */}
          <span className={s.flow}>
            <span className={s.flowTitle}>Workflow · reorders</span>
            <span className={s.steps}>
              <span className={s.rail}>
                <span className={s.pulse} />
              </span>
              <span className={`${s.node} ${s.done}`}>
                <span className={s.icon}>⚡</span>Low stock found
              </span>
              <span className={`${s.node} ${s.done}`}>
                <span className={s.icon}>✦</span>AI drafts order
              </span>
              <span className={`${s.node} ${s.live}`}>
                <span className={s.icon}>✉</span>Supplier emailed
              </span>
              <span className={s.node}>
                <span className={s.icon}>▤</span>Dashboard updated
              </span>
            </span>
            <span className={s.chart}>
              <i style={{ height: "38%" }} />
              <i style={{ height: "55%" }} />
              <i style={{ height: "46%" }} />
              <i style={{ height: "70%" }} />
              <i style={{ height: "62%" }} />
              <i style={{ height: "88%" }} />
            </span>
          </span>
        </span>
      </span>
      <span className={s.toast}>
        <span className={s.toastDot} />
        Workflow ran · 2 hours saved today
      </span>
    </span>
  );
}
