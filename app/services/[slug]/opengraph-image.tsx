import { ImageResponse } from "next/og";
import { servicePages } from "@/content/servicePages";
import { site } from "@/content/site";

export const alt = "Service";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return servicePages.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = site.services.items.find((w) => w.slug === slug);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#08080A", padding: 24 }}>
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            borderRadius: 28,
            padding: "56px 64px",
            color: "#F0F0F3",
            backgroundColor: "#0C0C0F",
            backgroundImage:
              "radial-gradient(ellipse 620px 300px at 80% 100%, rgba(31,175,122,0.7), rgba(31,175,122,0) 100%)",
          }}
        >
          <div style={{ display: "flex", fontSize: 22, letterSpacing: 2, textTransform: "uppercase", color: "#6EE7B7" }}>
            {`Service · ${item?.label ?? ""}`}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1, letterSpacing: -3 }}>{item?.title ?? site.name}</div>
            <div style={{ display: "flex", fontSize: 30, color: "#A1A1AA", maxWidth: 960 }}>{item ? item.desc.split(". ")[0] + "." : ""}</div>
          </div>
          <div style={{ display: "flex", fontSize: 26, fontWeight: 700 }}>{site.name}</div>
        </div>
      </div>
    ),
    size,
  );
}
