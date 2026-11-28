import s from "./Label.module.css";

type Props = {
  n: string;
  title: string;
  tone?: "light" | "dark";
  className?: string;
  /** Render as the section heading when the design has no other visible h2. */
  as?: "p" | "h2";
  id?: string;
};

/** "(SV — 0N)" mono eyebrow with a title line beneath. */
export function Label({ n, title, tone = "light", className, as: Tag = "p", id }: Props) {
  return (
    <Tag id={id} className={`${s.label} ${tone === "dark" ? s.dark : ""} ${className ?? ""}`}>
      <span className={s.index}>(SV — {n})</span>
      <span>{title}</span>
    </Tag>
  );
}
