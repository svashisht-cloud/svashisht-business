"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Arc, Globe } from "cobe";
import { site } from "@/content/site";
import s from "./Discover.module.css";

/* ---------- The story's timeline (ms) ---------- */
const STEP_START = [0, 3400, 7600];
const FLY: [number, number] = [3400, 5800]; // the arc flies Berlin → Vancouver
const END = 11800; // the last step ends; the outro rewinds the globe
const LOOP = 13600;
/** Reduced motion: the finished scene, drawn once. */
const STILL_T = 11000;

const BERLIN: [number, number] = [52.52, 13.4];
const VANCOUVER: [number, number] = [49.28, -123.12];

/* Faint traffic elsewhere: other brands finding other creators. */
const AMBIENT: [number, number][][] = [
  [[40.71, -74.0], [51.51, -0.13]],
  [[35.68, 139.69], [-33.87, 151.21]],
  [[-23.55, -46.63], [38.72, -9.14]],
  [[19.08, 72.88], [25.2, 55.27]],
  [[34.05, -118.24], [19.43, -99.13]],
];
const CREATORS: [number, number][] = [
  VANCOUVER, [51.51, -0.13], [-33.87, 151.21], [38.72, -9.14], [25.2, 55.27], [19.43, -99.13], [43.65, -79.38],
];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const span = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
/** cobe's rotation that puts a longitude at the centre. */
const phiFor = (lon: number) => (3 * Math.PI) / 2 - (lon * Math.PI) / 180;

/** Longitude at the centre of the view at time t. */
function focusLon(t: number) {
  if (t < FLY[0]) return 6 - 8 * (t / FLY[0]);
  if (t < FLY[1]) return -2 - 66 * ease(span(t, FLY[0], FLY[1]));
  if (t < END) return -68 - 12 * span(t, FLY[1], END);
  return -80 + 86 * ease(span(t, END, LOOP));
}

/** What the cards show at time t (only changes a few times a loop). */
function sceneAt(t: number, queryLen: number) {
  return {
    step: t < STEP_START[1] ? 0 : t < STEP_START[2] ? 1 : 2,
    typed: Math.round(queryLen * span(t, 400, 1700)),
    results: t > 1900,
    picked: t > 2600,
    site: t > 5500 && t < END + 200,
    kit: t > 8000,
    mail: t > 8800,
    out: t > END,
  };
}
type Scene = ReturnType<typeof sceneAt>;
const same = (a: Scene, b: Scene) =>
  (Object.keys(a) as (keyof Scene)[]).every((k) => a[k] === b[k]);

function arcsAt(t: number, now: number): Arc[] {
  const fly = ease(span(t, FLY[0], FLY[1]));
  const back = ease(span(t, END, END + 900));
  const main: Arc = {
    from: BERLIN,
    to: VANCOUVER,
    color: [1, 0.42, 0.62],
    progress: back > 0 ? [back, 1] : fly,
  };
  const ambient = AMBIENT.map(([from, to], i): Arc => {
    // A short dash sliding along each route, out of step with the others.
    const x = ((now / 4200 + i * 0.37) % 1.5) - 0.25;
    return { from, to, color: [0.36, 0.42, 0.85], progress: [clamp(x), clamp(x + 0.3)] };
  });
  return fly > 0 ? [...ambient, main] : ambient;
}

export function DiscoverStory({ head }: { head: ReactNode }) {
  const d = site.discover;
  const sc = d.scene;
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [scene, setScene] = useState<Scene>(() => sceneAt(0, sc.query.length));
  const [still, setStill] = useState(false);
  const [ready, setReady] = useState(false);
  /** Set by the step buttons: where to jump, and where to stop. */
  const seek = useRef<{ to: number; hold: number } | null>(null);
  const [held, setHeld] = useState<number | null>(null);

  useEffect(() => {
    const el = stage.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let globe: Globe | null = null;
    let frame = 0;
    let visible = false;
    let started = false;
    let disposed = false;
    let t = 0;
    let last = 0;
    let hold: number | null = null;
    let shown = sceneAt(0, sc.query.length);

    const size = () => {
      const w = cv.offsetWidth;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      return { width: w * dpr, height: w * dpr, devicePixelRatio: dpr };
    };

    const draw = (now: number) => {
      globe?.update({ phi: phiFor(focusLon(t)), arcs: arcsAt(t, now) });
      const next = sceneAt(t, sc.query.length);
      if (!same(next, shown)) {
        shown = next;
        setScene(next);
      }
    };

    const tick = (now: number) => {
      frame = 0;
      if (!visible || document.hidden || disposed) return;
      const dt = last ? Math.min(now - last, 64) : 0;
      last = now;
      if (seek.current) {
        t = seek.current.to;
        hold = Number.isFinite(seek.current.hold) ? seek.current.hold : null;
        seek.current = null;
      }
      t = hold !== null ? Math.min(t + dt, hold) : (t + dt) % LOOP;
      draw(now);
      frame = requestAnimationFrame(tick);
    };
    const play = () => {
      if (reduce || frame || !globe) return;
      last = 0;
      frame = requestAnimationFrame(tick);
    };

    const start = async () => {
      started = true;
      const { default: createGlobe } = await import("cobe");
      if (disposed) return;
      try {
        globe = createGlobe(cv, {
          ...size(),
          phi: phiFor(focusLon(0)),
          theta: 0.42,
          dark: 1,
          diffuse: 1.4,
          mapSamples: 16000,
          mapBrightness: 5,
          baseColor: [0.32, 0.35, 0.55],
          markerColor: [1, 0.45, 0.66],
          glowColor: [0.3, 0.36, 0.78],
          markers: [
            { location: BERLIN, size: 0.05, color: [0.6, 0.66, 1] },
            ...CREATORS.map((location) => ({ location, size: location === VANCOUVER ? 0.07 : 0.03 })),
          ],
          arcs: [],
          arcColor: [1, 0.45, 0.66],
          arcWidth: 0.6,
          arcHeight: 0.28,
          markerElevation: 0.01,
        });
      } catch {
        return; // No WebGL: the cards still tell the story over the drawn sphere.
      }
      setReady(true);
      if (reduce) {
        t = STILL_T;
        draw(0);
        globe.update({ arcs: arcsAt(STILL_T, 0).map((a) => ({ ...a, progress: 1 })) });
        return;
      }
      draw(0);
      play();
    };

    // eslint-disable-next-line react-hooks/set-state-in-effect -- read once on mount
    if (reduce) setStill(true);

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible && !started) void start();
        else if (visible) play();
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(el);

    const ro = new ResizeObserver(() => {
      if (!globe) return;
      globe.update(size());
      if (reduce) draw(0);
    });
    ro.observe(cv);

    const wake = () => !document.hidden && visible && play();
    document.addEventListener("visibilitychange", wake);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", wake);
      globe?.destroy();
    };
  }, [sc.query.length]);

  const goTo = (i: number) => {
    const to = i === 0 ? 0 : STEP_START[i];
    const hold = (STEP_START[i + 1] ?? END) - 1;
    seek.current = { to, hold };
    setHeld(i);
  };
  const resume = () => {
    seek.current = { to: STEP_START[held ?? 0], hold: Infinity };
    setHeld(null);
  };

  const active = still ? -1 : scene.step;
  const s3 = still ? { ...sceneAt(STILL_T, sc.query.length), out: false } : scene;

  return (
    <div className={s.layout}>
      <div className={s.head}>
        {head}
        <ol className={s.steps}>
          {d.steps.map((st, i) => (
            <li key={st.title}>
              <button
                type="button"
                className={s.step}
                aria-current={active === i ? "step" : undefined}
                aria-pressed={held === i}
                disabled={still}
                onClick={() => (held === i ? resume() : goTo(i))}
              >
                <span className={s.stepNum} aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className={s.stepBody}>
                  <b>{st.title}</b>
                  <span>{st.text}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div
        ref={stage}
        className={s.stage}
        aria-hidden="true"
        data-ready={ready || undefined}
        data-step={still ? "all" : scene.step}
        data-out={s3.out || undefined}
      >
        <div className={s.sphere} />
        <canvas ref={canvas} className={s.globe} />

        {/* 1. The brand's search */}
        <div className={`${s.card} ${s.search}`} data-on>
          <div className={s.searchWho}>
            <span className={s.brandMark}>A</span>
            <span>
              <b>{sc.brand}</b>
              <small>{sc.brandCity}</small>
            </span>
          </div>
          <div className={s.searchBar}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <circle cx="11" cy="11" r="6.5" />
              <path d="m16 16 4 4" />
            </svg>
            <span>
              {sc.query.slice(0, s3.typed)}
              {!still && s3.typed < sc.query.length && <i className={s.caret} />}
            </span>
          </div>
          <ul className={s.results} data-on={s3.results || undefined}>
            {sc.results.map((r, i) => (
              <li key={r.title} data-picked={(i === 0 && s3.picked) || undefined}>
                {r.url ? <small>{r.url}</small> : <small className={s.bar} />}
                <b>{r.title}</b>
              </li>
            ))}
          </ul>
        </div>

        {/* 2. The creator's site */}
        <div className={`${s.card} ${s.site}`} data-on={s3.site || undefined}>
          <div className={s.addr}>
            <i />
            <i />
            <i />
            <span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                <rect x="5" y="11" width="14" height="10" rx="2" />
                <path d="M8 11V8a4 4 0 0 1 8 0v3" />
              </svg>
              {sc.domain}
            </span>
          </div>
          <div className={s.profile}>
            <span className={s.avatar}>KR</span>
            <span>
              <b>{sc.creator}</b>
              <small>
                {sc.niche} · {sc.audience}
              </small>
            </span>
          </div>
          <div className={s.thumbs}>
            <i />
            <i />
            <i />
          </div>
          <div className={s.siteBtns}>
            <span className={s.kit} data-done={s3.kit || undefined}>
              {s3.kit ? `✓ ${sc.mediaKitDone}` : sc.mediaKit}
            </span>
            <span className={s.work}>{sc.workWithMe}</span>
          </div>
        </div>

        {/* 3. The collab request */}
        <div className={`${s.card} ${s.mail}`} data-on={s3.mail || undefined}>
          <span className={s.appIcon}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
          </span>
          <span className={s.mailBody}>
            <span className={s.mailHead}>
              <b>{sc.notification.app}</b>
              <small>{sc.notification.time}</small>
            </span>
            <b className={s.mailTitle}>{sc.notification.title}</b>
            <span className={s.mailText}>{sc.notification.text}</span>
          </span>
        </div>
      </div>

    </div>
  );
}
