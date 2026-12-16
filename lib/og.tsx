import { ImageResponse } from "next/og";
import { logoPaths } from "@/components/Logo";

// One layout for every share image: logo top, title + line in the middle,
// eyebrow at the bottom. Warm glow for creator pages, periwinkle for AI/software.
export const ogSize = { width: 1200, height: 630 };

const GLOW = {
  warm: "radial-gradient(ellipse 620px 300px at 20% 95%, rgba(255,95,162,0.55), rgba(255,95,162,0) 100%), radial-gradient(ellipse 460px 240px at 95% 15%, rgba(255,138,92,0.35), rgba(255,138,92,0) 100%)",
  cool: "radial-gradient(ellipse 620px 300px at 20% 95%, rgba(81,97,210,0.75), rgba(81,97,210,0) 100%), radial-gradient(ellipse 420px 220px at 95% 20%, rgba(81,97,210,0.35), rgba(81,97,210,0) 100%)",
};

export function ogImage({
  eyebrow,
  title,
  line,
  tone = "warm",
}: {
  eyebrow: string;
  title: string;
  line?: string;
  tone?: "warm" | "cool";
}) {
  const [, , fw, fh] = logoPaths.fBox;
  const [, wy, ww, wh] = logoPaths.wordBox;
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
            backgroundImage: GLOW[tone],
          }}
        >
          {/* Logo: the F tile and the "forte" wordmark, as vector paths. */}
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 14,
                background: "#FAFAFB",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width={(26 * fw) / fh} height={26} viewBox={`0 -730 ${fw} ${fh}`}>
                <path d={logoPaths.f} fill="#111114" />
              </svg>
            </div>
            <svg width={(30 * ww) / wh} height={30} viewBox={`0 ${wy} ${ww} ${wh}`}>
              <path d={logoPaths.word} fill="#F0F0F3" />
            </svg>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div style={{ display: "flex", fontSize: 72, fontWeight: 700, lineHeight: 1.02, letterSpacing: -3, maxWidth: 1000 }}>
              {title}
            </div>
            {line && <div style={{ display: "flex", fontSize: 28, lineHeight: 1.35, color: "#A1A1AA", maxWidth: 960 }}>{line}</div>}
          </div>
          <div style={{ display: "flex", fontSize: 22, letterSpacing: 2, textTransform: "uppercase", color: tone === "warm" ? "#FF8FB8" : "#9AA8FF" }}>
            {eyebrow}
          </div>
        </div>
      </div>
    ),
    ogSize,
  );
}

/** First sentence of a description, for the line under the title. */
export const firstSentence = (text: string) => text.split(". ")[0].replace(/\.?$/, ".");
