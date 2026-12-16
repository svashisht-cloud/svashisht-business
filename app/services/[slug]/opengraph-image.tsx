import { servicePages } from "@/content/servicePages";
import { site } from "@/content/site";
import { firstSentence, ogImage, ogSize } from "@/lib/og";

export const alt = "Service";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return servicePages.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = site.services.items.find((w) => w.slug === slug);
  return ogImage({
    eyebrow: `Service · ${item?.label ?? ""}`,
    title: item?.title ?? site.name,
    line: item ? firstSentence(item.desc) : undefined,
  });
}
