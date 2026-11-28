"use client";

import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { site } from "@/content/site";
import { DashboardScene } from "./DashboardScene";
import { ChatScene } from "./ChatScene";
import { AutomationScene } from "./AutomationScene";
import s from "./LiveDemo.module.css";

const d = site.howIWork.demo;

/** How long each step of each scene is held before autoplay moves on (ms). */
const TIMINGS: readonly (readonly number[])[] = [
  [2200, 2600, 2800], // dashboard: table → row opened → reorder sent
  [1000, 1000, 1100, 1100, 900, 2800, 1000, 3400], // chat
  [800, 650, 650, 650, 650, 650, 3000], // automation: trigger → 5 steps → done
];
/** Steps that wait for the visitor while they're engaged (scene → step). */
const GATES: Record<number, number> = { 0: 1, 1: 5 };
/** After the visitor's last click, autoplay resumes once they've been idle this long. */
const IDLE_RESUME = 9000;

const last = (scene: number) => TIMINGS[scene].length - 1;

/**
 * Illustrative three-scene product demo: an inventory dashboard, an AI support
 * agent handling a refund on the same item, and the automation that refund
 * sets off. Plays on its own while on screen; any click hands control to the
 * visitor. Made-up data, not a real product.
 */
export function LiveDemo() {
  const [scene, setScene] = useState(0);
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [ordered, setOrdered] = useState<number[]>([]);
  const [choice, setChoice] = useState<number | null>(null);
  const [restocked, setRestocked] = useState(false);

  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [engaged, setEngaged] = useState(false);

  const rootRef = useRef<HTMLElement>(null);
  const idleRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();

  // Only run while the demo is actually on screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);


  useEffect(() => () => clearTimeout(idleRef.current), []);

  const engage = useCallback(() => {
    setEngaged(true);
    clearTimeout(idleRef.current);
    idleRef.current = setTimeout(() => setEngaged(false), IDLE_RESUME);
  }, []);

  const goScene = useCallback(
    (next: number, finished: boolean) => {
      setScene(next);
      if (next === 0) {
        setSelected(finished ? 0 : null);
        setOrdered(finished ? [0] : []);
      }
      if (next === 1) setChoice(finished ? 0 : null);
      if (next === 2 && finished) setRestocked(true);
      setStep(finished ? last(next) : 0);
    },
    [],
  );

  // Reduced motion: no autoplay; each scene shows its finished state.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      setReduced(mq.matches);
      if (mq.matches) goScene(0, true); // in practice this runs on mount, at scene 0
    };
    const id = requestAnimationFrame(apply);
    mq.addEventListener("change", apply);
    return () => {
      cancelAnimationFrame(id);
      mq.removeEventListener("change", apply);
    };
  }, [goScene]);

  // Autoplay: advance one step at a time. Autoplay performs the "user" actions
  // itself unless the visitor is hovering, focused or has just clicked.
  useEffect(() => {
    if (!visible || reduced) return;
    const held = hovered || focused || engaged;
    const end = last(scene);
    if (held && (step === end || GATES[scene] === step)) return;

    const t = setTimeout(() => {
      if (step === end) return goScene((scene + 1) % TIMINGS.length, false);
      if (scene === 0 && step === 0) setSelected((v) => v ?? 0);
      if (scene === 0 && step === 1) {
        setSelected(0);
        setOrdered((o) => (o.includes(0) ? o : [...o, 0]));
      }
      if (scene === 1 && step === 5) setChoice((c) => c ?? 0);
      if (scene === 2 && step + 1 === end) setRestocked(true);
      setStep(step + 1);
    }, TIMINGS[scene][step]);
    return () => clearTimeout(t);
  }, [scene, step, visible, reduced, hovered, focused, engaged, goScene]);

  // Visitor actions.
  const selectRow = (i: number) => {
    engage();
    setSelected(i);
    if (step === 0) setStep(1);
  };
  const reorder = (i: number) => {
    engage();
    setOrdered((o) => (o.includes(i) ? o : [...o, i]));
    setStep(last(0));
  };
  const choose = (i: number) => {
    engage();
    setChoice(i);
    setStep(reduced ? last(1) : 6);
  };
  const runAgain = () => {
    engage();
    setStep(reduced ? last(2) : 0);
  };
  const pickTab = (i: number) => {
    engage();
    if (i !== scene) goScene(i, reduced);
  };
  const onTabKey = (e: KeyboardEvent) => {
    const delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (scene + delta + d.tabs.length) % d.tabs.length;
    pickTab(next);
    tabRefs.current[next]?.focus();
  };

  const progress = reduced ? 1 : (step + 1) / TIMINGS[scene].length;

  return (
    <figure
      ref={rootRef}
      className={s.demo}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
      }}
    >
      <figcaption className="sr-only">
        Illustrative, interactive demo with made-up data: an inventory dashboard, an AI support agent handling a refund,
        and the automation that refund triggers.
      </figcaption>

      <div className={s.bar}>
        <span className={s.dots} aria-hidden="true">
          <span className={s.dot} style={{ background: "#F87171" }} />
          <span className={s.dot} style={{ background: "#FBBF24" }} />
          <span className={s.dot} style={{ background: "#4ADE80" }} />
        </span>
        <span className={s.title}>{d.titles[scene]}</span>
        <span className={s.live} aria-hidden="true">
          ● Live
        </span>
      </div>

      <div className={s.tabs} role="tablist" aria-label="Demo scenes" onKeyDown={onTabKey}>
        {d.tabs.map((label, i) => (
          <button
            key={label}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${uid}-tab-${i}`}
            aria-selected={i === scene}
            aria-controls={`${uid}-panel`}
            tabIndex={i === scene ? 0 : -1}
            className={`${s.tab} ${i === scene ? s.tabOn : ""}`}
            onClick={() => pickTab(i)}
          >
            <span className={s.tabNum} aria-hidden="true">
              0{i + 1}
            </span>
            {label}
            <span className={s.track} aria-hidden="true">
              <span className={s.fill} style={{ transform: `scaleX(${i === scene ? progress : i < scene ? 1 : 0})` }} />
            </span>
          </button>
        ))}
      </div>

      <div className={s.stage} role="tabpanel" id={`${uid}-panel`} aria-labelledby={`${uid}-tab-${scene}`}>
        <div key={scene} className={s.scene}>
          {scene === 0 && (
            <DashboardScene
              data={d.dashboard}
              selected={selected}
              ordered={ordered}
              restocked={restocked}
              onSelect={selectRow}
              onReorder={reorder}
            />
          )}
          {scene === 1 && <ChatScene data={d.chat} step={step} choice={choice} live={engaged} onChoose={choose} />}
          {scene === 2 && (
            <AutomationScene
              data={d.automation}
              trigger={d.chat.choices[choice ?? 0].trigger}
              step={step}
              done={step === last(2)}
              onRunAgain={runAgain}
            />
          )}
        </div>
      </div>

      <p className={s.fig} aria-hidden="true">
        {d.fig}
      </p>
    </figure>
  );
}
