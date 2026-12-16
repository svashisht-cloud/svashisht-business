import s from "./Label.module.css";

type Props = {
  title: string;
  tone?: "light" | "dark";
  /** Creator-facing: the dot takes the warm gradient. */
  warm?: boolean;
  className?: string;
  /** Render as the section heading when the design has no other visible h2. */
  as?: "p" | "h2";
  id?: string;
};

/** Section eyebrow: a small dot and a mono uppercase title (the site's one label motif). */
export function Label({ title, tone = "light", warm, className, as: Tag = "p", id }: Props) {
  return (
    <Tag id={id} className={`${s.label} ${tone === "dark" ? s.dark : ""} ${warm ? s.warm : ""} ${className ?? ""}`}>
      <span className={s.dot} aria-hidden="true" />
      <span>{title}</span>
    </Tag>
  );
}
