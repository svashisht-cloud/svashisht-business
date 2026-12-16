import { caseStudies } from "@/content/caseStudies";
import { site } from "@/content/site";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "Case study";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = site.work.items.find((w) => w.slug === slug);
  return ogImage({
    eyebrow: `Case study · ${item?.tag ?? ""}`,
    title: item?.title ?? site.name,
    line: item?.line,
    // Websites are creator work; Forte Resume is software.
    tone: item?.tag === "Website" ? "warm" : "cool",
  });
}
