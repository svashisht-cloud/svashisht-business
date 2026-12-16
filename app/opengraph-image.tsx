import { plain } from "@/components/Accent";
import { site } from "@/content/site";
import { ogImage, ogSize } from "@/lib/og";

export const alt = site.seo.title;
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogImage({
    eyebrow: site.hero.eyebrow,
    title: plain(site.hero.slides[0].headline).replace("{creators}", "creators."),
  });
}
