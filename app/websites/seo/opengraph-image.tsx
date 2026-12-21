import { seoPage } from "@/content/seoPage";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "SEO and AI search for creators, by Forte";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ eyebrow: seoPage.eyebrow, title: seoPage.title, line: seoPage.line });
}
