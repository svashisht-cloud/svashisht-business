import s from "./AiAppMocks.module.css";

/*
 * How the AI software we build looks, drawn in HTML/CSS with made-up data
 * (a fictional shop, "Northside Outfitters"). Decorative: each frame has a
 * short text description for screen readers instead of its contents.
 */

function Frame({ url, label, children }: { url: string; label: string; children: React.ReactNode }) {
  return (
    <figure className={s.frame}>
      <figcaption className="sr-only">{label}</figcaption>
      <div className={s.bar} aria-hidden="true">
        <span className={s.dots}>
          <i />
          <i />
          <i />
        </span>
        <span className={s.url}>{url}</span>
      </div>
      <div className={s.app} aria-hidden="true">
        {children}
      </div>
    </figure>
  );
}

/** Operations dashboard: KPIs, a weekly chart and the items that need attention. */
export function AiDashboardMock() {
  const week = [42, 55, 48, 63, 58, 81, 74];
  return (
    <Frame
      url="ops.northside-outfitters.com"
      label="Illustration of an operations dashboard: today's sales, orders, low-stock items and hours saved, a weekly sales chart, and items the AI has flagged, such as a reorder waiting for approval."
    >
      <div className={s.dash}>
        <nav className={s.side}>
          <b className={s.brand}>
            <span className={s.logo}>N</span> Northside
          </b>
          <span className={s.navOn}>▦ Overview</span>
          <span>▤ Inventory</span>
          <span>◫ Orders</span>
          <span>✦ Assistant</span>
          <span>⚡ Automations</span>
        </nav>
        <div className={s.main}>
          <div className={s.top}>
            <div>
              <b>Good morning, Alex</b>
              <small>Tuesday · all 3 stores</small>
            </div>
            <span className={s.live}>● Live</span>
          </div>
          <div className={s.kpis}>
            <span>
              <small>Sales today</small>
              <b>$4,280</b>
              <em className={s.up}>▲ 12%</em>
            </span>
            <span>
              <small>Orders</small>
              <b>38</b>
              <em className={s.up}>▲ 5</em>
            </span>
            <span>
              <small>Low stock</small>
              <b className={s.warn}>3</b>
              <em>2 reorders drafted</em>
            </span>
            <span>
              <small>Hours saved</small>
              <b>14h</b>
              <em>this week</em>
            </span>
          </div>
          <div className={s.chart}>
            <div className={s.chartHead}>
              <b>Sales this week</b>
              <small>vs last week</small>
            </div>
            <div className={s.bars}>
              {week.map((h, i) => (
                <span key={i} className={i === 5 ? s.barOn : ""}>
                  <i style={{ height: `${h}%` }} />
                  <small>{"MTWTFSS"[i]}</small>
                </span>
              ))}
            </div>
          </div>
          <div className={s.table}>
            <b className={s.tableHead}>Needs your attention</b>
            <span className={s.row}>
              <span>
                Trail Runner · Size 9<small>4 left · sells out Friday</small>
              </span>
              <span className={s.pillAi}>✦ Reorder drafted</span>
              <span className={s.btn}>Approve</span>
            </span>
            <span className={s.row}>
              <span>
                Order #1042 refund<small>Handled by the support agent</small>
              </span>
              <span className={s.pillOk}>Done</span>
              <span className={s.btnGhost}>View</span>
            </span>
            <span className={s.row}>
              <span>
                Merino Crew · M<small>7 left · slower this week</small>
              </span>
              <span className={s.pill}>Watching</span>
              <span className={s.btnGhost}>Details</span>
            </span>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/** Staff assistant that answers from the business's own documents, with sources. */
export function AiAssistantMock() {
  return (
    <Frame
      url="help.northside-outfitters.com"
      label="Illustration of a staff assistant: a staff member asks about the return policy for sale items, the assistant answers from the company handbook with sources, then drafts a reply to a customer email."
    >
      <div className={s.chat}>
        <div className={s.chatHead}>
          <span className={s.orb} />
          <span>
            <b>Staff assistant</b>
            <small>Answers from your handbook and policies</small>
          </span>
        </div>
        <div className={s.log}>
          <span className={`${s.msg} ${s.me}`}>What&apos;s our return policy for sale items?</span>
          <span className={`${s.msg} ${s.ai}`}>
            Sale items can be returned within <b>14 days</b> for store credit. Full-price items get 30 days and a
            refund to the original card.
            <span className={s.sources}>
              <span>📄 Returns policy · p.2</span>
              <span>📘 Staff handbook · §4</span>
            </span>
          </span>
          <span className={`${s.msg} ${s.me}`}>Draft a reply to Sam&apos;s email about his sale jacket.</span>
          <span className={`${s.msg} ${s.ai} ${s.draft}`}>
            <small>✉ Draft reply to Sam</small>
            Hi Sam, thanks for getting in touch. As the jacket was on sale, we can offer store credit within 14 days
            of delivery…
            <span className={s.actions}>
              <span className={s.btn}>Send</span>
              <span className={s.btnGhost}>Edit</span>
            </span>
          </span>
        </div>
        <div className={s.input}>
          Ask about policies, stock, orders…<span className={s.send}>↑</span>
        </div>
      </div>
    </Frame>
  );
}
