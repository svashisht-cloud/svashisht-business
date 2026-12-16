import { SitePreview } from "./SitePreview";
import mridul from "@/public/previews/mridulpahwa.webp";
import forte from "@/public/previews/forteresume.webp";

// Live sites shown in place of illustrative diagrams. Each starts as a
// screenshot (public/previews/, taken at 1440px wide) and goes live on click.
type Props = { tag: string; fig?: string; cue?: boolean; priority?: boolean };

export function PortfolioPreview({ tag, cue, priority }: Props) {
  return (
    <SitePreview
      url="https://mridulpahwa.com/"
      tag={tag}
      cue={cue}
      priority={priority}
      poster={mridul}
      title="Live preview of Mridul Pahwa's photography website"
    />
  );
}

export function FortePreview({ tag, cue, priority }: Props) {
  return (
    <SitePreview
      url="https://forteresume.com/"
      tag={tag}
      cue={cue}
      priority={priority}
      poster={forte}
      title="Live preview of the Forte Resume website"
    />
  );
}
