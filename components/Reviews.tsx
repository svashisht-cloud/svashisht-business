import { site } from "@/content/site";
import { Label } from "./Label";
import { ReviewsCarousel } from "./ReviewsCarousel";
import s from "./Reviews.module.css";

/** Section 04, "Kind words": customer reviews in a centred carousel. */
export function Reviews() {
  const r = site.reviews;
  return (
    <section id="reviews" className={`${s.section} screen on-dark spec`} aria-labelledby="reviews-title">
      <Label n="04" title={r.label} tone="dark" />
      <div className={s.body}>
        <h2 id="reviews-title" className={`${s.heading} reveal-mask`}>
          {r.heading.lead} <em className={s.accent}>{r.heading.accent}</em>
        </h2>
        <ReviewsCarousel items={r.items} />
      </div>
    </section>
  );
}
