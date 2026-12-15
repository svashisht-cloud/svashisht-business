import s from "./Faq.module.css";

type Item = { q: string; a: string };

const pad = (n: number) => `${String(n).padStart(3, "0")}.`;

/** Open/close question list, shared by the home FAQ and /faq. */
export function FaqList({ items, className }: { items: readonly Item[]; className?: string }) {
  return (
    <div className={`${s.list} ${className ?? ""}`}>
      {items.map((item, i) => (
        <details key={item.q} className={s.item}>
          <summary className={s.summary}>
            <span className={s.n}>{pad(i + 1)}</span>
            <span className={s.q}>{item.q}</span>
            <span className={s.toggle} aria-hidden="true" />
          </summary>
          <p className={s.a}>{item.a}</p>
        </details>
      ))}
    </div>
  );
}
