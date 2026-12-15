"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { site } from "@/content/site";
import { onNeed } from "@/lib/need";
import { FaqList } from "./FaqList";
import s from "./Faq.module.css";

const f = site.faq;
const groups = f.groups;
/** Hero door / contact need → FAQ tab. */
const TAB_FOR_NEED: Record<string, string> = { "A website": "creators", "AI software": "businesses" };

/**
 * Home FAQ: one tab per audience, showing the first few questions, and a link
 * to /faq for the rest. Follows the visitor's hero choice until they pick a
 * tab themselves.
 */
export function FaqTabs() {
  const [tab, setTab] = useState(groups[0].id);
  const picked = useRef(false);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();
  const active = Math.max(0, groups.findIndex((g) => g.id === tab));
  const group = groups[active];

  useEffect(
    () =>
      onNeed((n) => {
        const id = TAB_FOR_NEED[n];
        if (id && !picked.current) setTab(id);
      }),
    [],
  );

  const pick = (i: number) => {
    picked.current = true;
    setTab(groups[i].id);
  };
  const onKey = (e: KeyboardEvent) => {
    const delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (active + delta + groups.length) % groups.length;
    pick(next);
    refs.current[next]?.focus();
  };

  const total = groups.reduce((n, g) => n + g.items.length, 0);

  return (
    <div className={s.tabsWrap}>
      <div className={s.tabs} role="tablist" aria-label={f.tabsLabel} onKeyDown={onKey}>
        {groups.map((g, i) => (
          <button
            key={g.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${uid}-tab-${g.id}`}
            aria-selected={i === active}
            aria-controls={`${uid}-panel`}
            tabIndex={i === active ? 0 : -1}
            className={`${s.tab} ${i === active ? s.tabOn : ""}`}
            data-warm={"warm" in g && g.warm ? "" : undefined}
            onClick={() => pick(i)}
          >
            {g.tab}
            <span className={s.tabCount}>{g.items.length}</span>
          </button>
        ))}
      </div>

      <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${group.id}`}>
        <FaqList key={group.id} items={group.items.slice(0, f.homeCount)} className={s.fade} />
      </div>

      <Link href={`/faq#${group.id}`} className={s.all}>
        {f.allLink} <span className={s.allCount}>({total})</span> <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}
