import { plain } from "@/components/Accent";
import { site } from "@/content/site";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "Frequently asked questions";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ eyebrow: site.faq.label, title: plain(site.faq.page.title), line: site.faq.page.intro });
}
