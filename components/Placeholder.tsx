import s from "./Placeholder.module.css";

/** Visible slot for content only the owner can supply. Must be filled before deploy. */
export function Placeholder({ prompt }: { prompt: string }) {
  return (
    <p className={s.slot}>
      <span className={s.tag}>[Your facts]</span> {prompt}
    </p>
  );
}
