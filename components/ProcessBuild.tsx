import s from "./ProcessBuild.module.css";

/**
 * Process: a site that builds itself as the steps scroll by. Reads --progress
 * (0 → 1, set by StepCounter on the pinned panel) as --k = 0…5, one stage per
 * step: (1) sketch, (2) layout, (3) design, (4) content, (5) review notes,
 * (6) launch, when the layers settle together and the address bar goes live.
 * Layers float apart in 3D until launch. CSS only; decorative.
 */
export function ProcessBuild({ domain }: { domain: string }) {
  return (
    <div className={s.scene} aria-hidden="true">
      <div className={s.mock}>
        {/* 0. The browser frame */}
        <div className={`${s.layer} ${s.frame}`} style={{ "--z": 0 } as React.CSSProperties}>
          <div className={s.bar}>
            <i />
            <i />
            <i />
            <span className={s.addr}>
              <span className={s.addrDraft} />
              <span className={s.addrLive}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
                  <rect x="5" y="11" width="14" height="10" rx="2" />
                  <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                </svg>
                {domain}
              </span>
            </span>
            <span className={s.live}>Live</span>
          </div>
        </div>

        {/* 1–2. Sketch, then layout blocks */}
        <div className={`${s.layer} ${s.grid}`} style={{ "--z": 1 } as React.CSSProperties}>
          <i className={s.gNav} />
          <i className={s.gHero} />
          <i className={s.gSide} />
          <i className={s.gCard} />
          <i className={s.gCard} />
          <i className={s.gCard} />
        </div>

        {/* 3. Design: colour and buttons */}
        <div className={`${s.layer} ${s.style}`} style={{ "--z": 2 } as React.CSSProperties}>
          <i className={s.sHero} />
          <i className={s.sBtn} />
          <i className={s.sBtn2} />
        </div>

        {/* 4. Content: the name, avatar and video thumbnails */}
        <div className={`${s.layer} ${s.content}`} style={{ "--z": 3 } as React.CSSProperties}>
          <span className={s.cName}>
            <i />
            Kai Rivers
          </span>
          <span className={s.cTitle}>I kayaked 200 km down a wild river</span>
          <i className={s.cThumb} />
          <i className={s.cThumb} />
          <i className={s.cThumb} />
        </div>

        {/* 5. Review notes */}
        <div className={`${s.layer} ${s.review}`} style={{ "--z": 4 } as React.CSSProperties}>
          <span className={s.note1}>✓ Love the colours</span>
          <span className={s.note2}>Bigger button?</span>
        </div>
      </div>
    </div>
  );
}
