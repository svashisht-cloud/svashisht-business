"use client";

import Link from "next/link";
import { useRef, useState, type TouchEvent } from "react";
import { usePhone } from "@/lib/usePhone";
import { site } from "@/content/site";
import { accent } from "../Accent";
import { CREATOR_ICONS } from "../creatorIcons";
import { Label } from "../Label";
import { CreatorSiteMock, type CreatorType, type Device, type Pins, type SiteStyle } from "./CreatorSiteMock";
import s from "./StyleExplorer.module.css";

const x = site.styleExplorer;

export function StyleExplorer() {
  const [type, setType] = useState<CreatorType>(x.types[0].id as CreatorType);
  const [style, setStyle] = useState<SiteStyle>(x.styles[0].id as SiteStyle);
  const t = x.types.find((i) => i.id === type) ?? x.types[0];
  // Hovering a style previews it on the mockup; clicking keeps it.
  const [preview, setPreview] = useState<SiteStyle | null>(null);
  const shownStyle = preview ?? style;
  const st = x.styles.find((i) => i.id === shownStyle) ?? x.styles[0];
  // hover: the button under the pointer or keyboard focus; stuck: the last one tapped/clicked.
  const [hover, setHover] = useState<number | null>(null);
  const [stuck, setStuck] = useState<number | null>(null);
  const shown = hover ?? stuck;
  const pins: Pins = { active: shown };
  // Desktop can switch the mockup to its phone view; phones only show that one.
  const [device, setDevice] = useState<Device>("desktop");
  const phone = usePhone();
  const shownDevice: Device = phone ? "mobile" : device;
  // Phones: swipe the mockup left or right to try the next or previous style.
  const touch = useRef<{ x: number; y: number } | null>(null);
  const swipeStart = (e: TouchEvent) => {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY };
  };
  const swipeEnd = (e: TouchEvent) => {
    const start = touch.current;
    touch.current = null;
    if (!phone || !start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(t.clientY - start.y) * 1.5) return;
    const i = x.styles.findIndex((st) => st.id === style);
    const next = x.styles[(i + (dx < 0 ? 1 : -1) + x.styles.length) % x.styles.length];
    setStyle(next.id as SiteStyle);
    setPreview(null);
  };

  return (
    <section id="creators" className={s.section} aria-labelledby="creators-title">
      <div className={`${s.controls} spec`}>
        <Label title={x.label} warm />
        <h2 id="creators-title" className={`${s.heading} reveal-mask`}>
          {accent(x.heading)}
        </h2>
        <p className={s.intro}>{x.intro}</p>

        <div className={s.group} role="group" aria-labelledby="creators-types">
          <p id="creators-types" className={s.groupLabel}>
            {x.typesLabel}
          </p>
          <div className={s.types}>
            {x.types.map((i) => (
              <button
                key={i.id}
                type="button"
                className={s.type}
                aria-pressed={i.id === type}
                onClick={() => {
                  setType(i.id as CreatorType);
                  setHover(null);
                  setStuck(null);
                }}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d={CREATOR_ICONS[i.icon]} />
                </svg>
                {i.label}
              </button>
            ))}
          </div>
        </div>

        <div className={s.group} role="group" aria-labelledby="creators-styles">
          <p id="creators-styles" className={s.groupLabel}>
            {x.stylesLabel}
          </p>
          <div className={s.styles}>
            {x.styles.map((i) => (
              <button
                key={i.id}
                type="button"
                className={s.style}
                data-style={i.id}
                aria-pressed={i.id === style}
                onClick={() => {
                  setStyle(i.id as SiteStyle);
                  setPreview(null);
                }}
                onMouseEnter={() => setPreview(i.id as SiteStyle)}
                onMouseLeave={() => setPreview(null)}
              >
                {i.label}
              </button>
            ))}
          </div>
          <p className={s.styleText}>{st.text}</p>
        </div>

      </div>

      <div className={`${s.stage} on-dark spec`} data-type={type}>
        <p className="sr-only" aria-live="polite">
          Showing an illustrative {st.label.toLowerCase()} website for a {t.label.toLowerCase()}
          {type === "realtor" ? ", with a 3D view of a building and the size of each floor" : ""}.
        </p>
        <div className={s.glow} aria-hidden="true" />
        {/* Phones: the two pickers as dropdowns, right above the site they change. */}
        <div className={s.phonePick}>
          <label className={s.select}>
            <span>{x.typesLabel}</span>
            <select
              value={type}
              onChange={(e) => {
                setType(e.target.value as CreatorType);
                setHover(null);
                setStuck(null);
              }}
            >
              {x.types.map((i) => (
                <option key={i.id} value={i.id}>
                  {i.label}
                </option>
              ))}
            </select>
          </label>
          <label className={s.select}>
            <span>{x.stylesLabel}</span>
            <select
              value={style}
              onChange={(e) => {
                setStyle(e.target.value as SiteStyle);
                setPreview(null);
              }}
            >
              {x.styles.map((i) => (
                <option key={i.id} value={i.id}>
                  {i.label}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className={s.mock} data-device={shownDevice} onTouchStart={swipeStart} onTouchEnd={swipeEnd}>
          {/* A new creator type swings in; a new style sweeps a light across it
              while its colours blend (keys replay the animations). */}
          <div key={type} className={s.flip}>
            <CreatorSiteMock type={type} style={shownStyle} pins={pins} device={shownDevice} />
          </div>
          <span key={`${type}-${shownStyle}`} className={s.sweep} aria-hidden="true" />
        </div>
        <div className={s.noteRow}>
          <p className={s.note}>{x.note}</p>
          <p className={s.swipeHint}>{x.swipeHint}</p>
          <div className={s.device} role="group" aria-label={x.deviceLabel}>
            {(["desktop", "mobile"] as const).map((d) => (
              <button key={d} type="button" aria-pressed={device === d} onClick={() => setDevice(d)}>
                {x.devices[d]}
              </button>
            ))}
          </div>
        </div>
        <div className={s.features}>
          <div className={s.pinList} role="group" aria-label={x.featuresLabel}>
            {t.features.map((f, i) => (
              <button
                key={f.title}
                type="button"
                className={s.pinBtn}
                aria-pressed={i === shown}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
                onClick={() => setStuck(stuck === i ? null : i)}
              >
                <span className={s.pinN}>{i + 1}</span>
                {f.title}
              </button>
            ))}
          </div>
          <div className={s.featFoot}>
            {shown === null ? (
              <p className={`${s.caption} ${s.hint}`}>
                <span className={s.hintHover}>{x.pinHint.hover}</span>
                <span className={s.hintTap}>{x.pinHint.tap}</span>
              </p>
            ) : (
              <p key={`${type}-${shown}`} className={s.caption}>
                {t.features[shown].text}
              </p>
            )}
            {"real" in t && t.real && (
              <Link href={t.real.href} className={s.real}>
                <span className={s.realBadge}>Real example</span>
                {t.real.label} <span aria-hidden="true">→</span>
              </Link>
            )}
            {"page" in t && t.page && (
              <Link href={t.page.href} className={s.real}>
                {t.page.label} <span aria-hidden="true">→</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
