import { getGuide, guides } from "@/content/guides";
import { site } from "@/content/site";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "A guide for creators, by Forte";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  return ogImage({ eyebrow: `Guide · ${guide?.eyebrow ?? ""}`, title: guide?.title ?? site.name });
}
