import { ImageResponse } from "next/og";
import { plain } from "@/components/Accent";
import { site } from "@/content/site";

// DRAFT: OG image layout, in the Direction D style.
export const alt = site.seo.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
              "radial-gradient(ellipse 620px 300px at 20% 95%, rgba(81,97,210,0.75), rgba(81,97,210,0) 100%), radial-gradient(ellipse 420px 220px at 95% 20%, rgba(81,97,210,0.35), rgba(81,97,210,0) 100%)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, fontWeight: 700 }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 14,
                background: "#FAFAFB",
                color: "#111114",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 34,
                fontWeight: 700,
              }}
            >
              F
            </div>
            {site.name.toLowerCase()}
          </div>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1, letterSpacing: -3, maxWidth: 980 }}>
            {plain(site.hero.slides[0].headline).replace("{creators}", "creators.")}
          </div>
          <div style={{ display: "flex", fontSize: 22, letterSpacing: 2, textTransform: "uppercase", color: "#9AA8FF" }}>
            {site.hero.eyebrow}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
