import { guidesIndex } from "@/content/guides";
import { plain } from "@/components/Accent";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "Website guides for creators, by Forte";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ eyebrow: guidesIndex.eyebrow, title: plain(guidesIndex.title), line: guidesIndex.intro });
}
