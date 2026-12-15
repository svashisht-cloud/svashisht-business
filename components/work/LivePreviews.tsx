import { SitePreview } from "./SitePreview";

// Live sites shown in place of illustrative diagrams.
type Props = { tag: string; fig?: string };

export function PortfolioPreview({ tag }: Props) {
  return <SitePreview url="https://mridulpahwa.com/" tag={tag} title="Live preview of Mridul Pahwa's photography website" />;
}

export function FortePreview({ tag }: Props) {
  return <SitePreview url="https://forteresume.com/" tag={tag} title="Live preview of the Forte website" />;
}
