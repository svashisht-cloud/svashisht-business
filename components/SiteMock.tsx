import s from "./SiteMock.module.css";

/**
 * Illustrative creator website in a browser frame, drawn in CSS (no real
 * screenshot): wordmark + nav, a large hero frame, a gallery grid and a
 * booking button. Decorative only.
 */
export function SiteMock() {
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
          <span className={s.url}>yourname.com</span>
        </span>
        <span className={s.page}>
          <span className={s.nav}>
            <b>YOUR NAME</b>
            <span>
              <i />
              <i />
              <i />
            </span>
            <em>Book a call</em>
          </span>
          <span className={s.hero}>
            <span className={s.heroText}>
              <b />
              <b />
              <i />
            </span>
          </span>
          <span className={s.gallery}>
            <i />
            <i />
            <i />
            <i />
          </span>
        </span>
      </span>
      <span className={s.toast}>
        <span className={s.toastDot} />
        New inquiry · Wedding, June 14
      </span>
    </span>
  );
}
