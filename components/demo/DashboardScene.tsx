import type { site } from "@/content/site";
import s from "./LiveDemo.module.css";

type Data = (typeof site)["howIWork"]["demo"]["dashboard"];

export function DashboardScene({
  data,
  selected,
  ordered,
  restocked,
  onSelect,
  onReorder,
}: {
  data: Data;
  selected: number | null;
  ordered: number[];
  restocked: boolean;
  onSelect: (i: number) => void;
  onReorder: (i: number) => void;
}) {
  // The first row is the item that gets returned in the chat scene.
  const rows = data.rows.map((r, i) => ({ ...r, qty: r.qty + (restocked && i === 0 ? 1 : 0) }));
  const isLow = (i: number) => rows[i].qty < rows[i].par && !ordered.includes(i);
  const lowCount = rows.filter((_, i) => isLow(i)).length;
  const sel = selected === null ? null : rows[selected];

  return (
    <div className={s.dash}>
      <div className={s.kpis}>
        <div className={s.kpi}>
          <b>3</b>
          <span>Locations</span>
        </div>
        <div className={s.kpi}>
          <b className={lowCount ? s.warnText : s.okText}>{lowCount}</b>
          <span>Low stock</span>
        </div>
        <div className={s.kpi}>
          <b>{data.orders}</b>
          <span>Orders today</span>
        </div>
      </div>

      <div className={s.table}>
        <div className={`${s.row} ${s.head}`} aria-hidden="true">
          <span>Item</span>
          <span className={s.hideSm}>Location</span>
          <span className={s.num}>On hand</span>
          <span className={s.num}>Status</span>
        </div>
        {rows.map((r, i) => (
          <button
            key={r.name}
            type="button"
            className={`${s.row} ${selected === i ? s.rowOn : ""}`}
            aria-pressed={selected === i}
            onClick={() => onSelect(i)}
          >
            <span className={s.item}>
              {r.name}
              {restocked && i === 0 && <em className={s.returned}>+1 returned</em>}
            </span>
            <span className={`${s.hideSm} ${s.mutedText}`}>{r.loc}</span>
            <span className={s.num}>{r.qty}</span>
            <span className={s.num}>
              {ordered.includes(i) ? (
                <span className={`${s.pill} ${s.pillOk}`}>Reordered</span>
              ) : isLow(i) ? (
                <span className={`${s.pill} ${s.pillWarn}`}>Low</span>
              ) : (
                <span className={s.pill}>OK</span>
              )}
            </span>
          </button>
        ))}
      </div>

      <div className={`${s.detail} ${sel ? s.detailOn : ""}`} aria-live="polite">
        {sel && selected !== null && (
          <>
            <div className={s.detailText}>
              <b>{sel.name}</b>
              <span>
                {sel.qty} on hand · par {sel.par} · ~{sel.perDay}/day
                {sel.qty < sel.par && ` · out in ${Math.max(1, Math.floor(sel.qty / sel.perDay))} day${Math.floor(sel.qty / sel.perDay) > 1 ? "s" : ""}`}
              </span>
            </div>
            {ordered.includes(selected) ? (
              <span className={s.sent}>✓ PO-{2291 + selected} sent</span>
            ) : sel.qty < sel.par ? (
              <button type="button" className={s.cta} onClick={() => onReorder(selected)}>
                Reorder {sel.reorder}
              </button>
            ) : (
              <span className={s.mutedText}>Stock healthy</span>
            )}
          </>
        )}
      </div>
    </div>
  );
}
