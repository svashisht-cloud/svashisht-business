import { plain } from "@/components/Accent";
import { ai } from "@/content/ai";
import { ogImage, ogSize } from "@/lib/og";

export const alt = ai.seo.title;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ eyebrow: ai.hero.eyebrow, title: plain(ai.hero.headline), tone: "cool" });
}
