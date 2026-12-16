import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { logoPaths } from "@/components/Logo";
import { site } from "@/content/site";
import { ogSize } from "@/lib/og";

// Home share image: a small copy of the hero. Left: logo, headline (accent word in
// the warm gradient), the three proof figures. Right: the Kai Rivers site (the
// hero's made-up YouTuber) in a browser, with the phone and a collab request
// overlapping it. Drawn in JSX for next/og: every box with children is flex.

export const alt = site.seo.shareTitle;
export const size = ogSize;
export const contentType = "image/png";

const WARM = "linear-gradient(100deg, #ff8a5c, #ff5fa2 55%, #b06cff)";
const SUNSET = "linear-gradient(100deg, #ff8a3d, #ff4d6d 50%, #a24bff)";
const INK = "#1d1430";

/** Headline split around the *accent* word; {creators} reads "creators." */
function headline() {
  const text = site.hero.slides[0].headline.replace("{creators}", "creators.");
  const [before, word, after] = text.split(/\*([^*]+)\*/);
  return { before, word, after };
}

/** A sunset sky with violet peaks, a river and a kayak: the featured thumbnail. */
function Thumb({ w, h, label, mark }: { w: number; h: number; label: string; mark: string }) {
  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        width: w,
        height: h,
        borderRadius: 8,
        overflow: "hidden",
        backgroundImage: "linear-gradient(170deg, #ffc371, #ff5f8f 60%, #5b3fa8)",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: w * 0.18,
          top: h * 0.2,
          width: h * 0.34,
          height: h * 0.34,
          borderRadius: 99,
          background: "rgba(255,255,255,0.55)",
        }}
      />
      <svg width={w} height={h} viewBox="0 0 100 60" preserveAspectRatio="none" style={{ position: "absolute", left: 0, top: 0 }}>
        <polygon points="-5,46 9,26 17,34 30,12 42,32 52,22 64,36 80,18 100,34 105,46" fill="#4a2f86" opacity="0.88" />
        <polygon points="0,48 30,42 60,46 100,41 100,60 0,60" fill="#ff9fb4" />
        <polygon points="0,52 40,49 70,52 100,50 100,60 0,60" fill="#6d4bc0" />
        <ellipse cx="18" cy="50" rx="7" ry="1.3" fill="#e8364f" />
      </svg>
      {/* the creator: shoulders, then the head */}
      <div
        style={{
          position: "absolute",
          right: w * 0.1,
          bottom: -h * 0.18,
          width: h * 0.62,
          height: h * 0.5,
          borderRadius: 999,
          background: "#24405a",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: w * 0.1 + h * 0.16,
          top: h * 0.3,
          width: h * 0.3,
          height: h * 0.3,
          borderRadius: 99,
          background: "#f2c6a4",
          borderTop: `${h * 0.07}px solid #2a1f2b`,
        }}
      />
      <div style={{ position: "absolute", left: w * 0.06, top: h * 0.1, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 3 }}>
        <div style={{ display: "flex", color: "#fff", fontSize: h * 0.14, fontWeight: 700, letterSpacing: -0.5 }}>{label}</div>
        <div
          style={{
            display: "flex",
            padding: "1px 6px",
            borderRadius: 4,
            background: "#ffd400",
            color: "#141414",
            fontSize: h * 0.12,
            fontWeight: 700,
          }}
        >
          {mark}
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: w * 0.42,
          top: h * 0.4,
          width: h * 0.3,
          height: h * 0.21,
          borderRadius: 6,
          background: "#ff3b4e",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width={h * 0.09} height={h * 0.1} viewBox="0 0 10 12">
          <polygon points="0,0 10,6 0,12" fill="#fff" />
        </svg>
      </div>
    </div>
  );
}

function Pill({ children, grad, size = 11 }: { children: string; grad?: boolean; size?: number }) {
  return (
    <div
      style={{
        display: "flex",
        padding: `${size * 0.45}px ${size * 0.95}px`,
        borderRadius: 999,
        fontSize: size,
        fontWeight: 700,
        color: grad ? "#fff" : "#c2185b",
        ...(grad ? { backgroundImage: SUNSET } : { border: "1px solid #f2b8c6" }),
      }}
    >
      {children}
    </div>
  );
}

const DISPLAY = "Space Grotesk";

export default async function OpengraphImage() {
  // The site's heading font (static Bold; next/og can't read variable fonts). OFL, see assets/fonts.
  const spaceGrotesk = await readFile(join(process.cwd(), "assets/fonts/SpaceGrotesk-Bold.ttf"));
  const h = headline();
  const [, , fw, fh] = logoPaths.fBox;
  const [, wy, ww, wh] = logoPaths.wordBox;
  const n = site.hero.showcase.notification;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#08080A", padding: 20 }}>
        <div
          style={{
            position: "relative",
            flex: 1,
            display: "flex",
            borderRadius: 28,
            overflow: "hidden",
            backgroundColor: "#0C0C0F",
            backgroundImage:
              "radial-gradient(ellipse 560px 320px at 78% 105%, rgba(255,95,162,0.5), rgba(255,95,162,0) 100%), radial-gradient(ellipse 420px 260px at 100% 0%, rgba(255,138,92,0.35), rgba(255,138,92,0) 100%), radial-gradient(ellipse 380px 260px at 0% 100%, rgba(176,108,255,0.22), rgba(176,108,255,0) 100%)",
            color: "#F0F0F3",
          }}
        >
          {/* ---------- Left: logo, headline, figures ---------- */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              width: 560,
              padding: "50px 0 50px 56px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 13,
                  background: "#FAFAFB",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg width={(23 * fw) / fh} height={23} viewBox={`0 -730 ${fw} ${fh}`}>
                  <path d={logoPaths.f} fill="#111114" />
                </svg>
              </div>
              <svg width={(27 * ww) / wh} height={27} viewBox={`0 ${wy} ${ww} ${wh}`}>
                <path d={logoPaths.word} fill="#F0F0F3" />
              </svg>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 17, letterSpacing: 2.5, color: "#FF8FB8" }}>
                <div style={{ width: 8, height: 8, borderRadius: 99, backgroundImage: WARM }} />
                {site.hero.eyebrow.toUpperCase()}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", fontFamily: DISPLAY, fontSize: 60, lineHeight: 1.02, letterSpacing: -2.6 }}>
                {h.before
                  .trim()
                  .split(" ")
                  .map((w, i) => (
                    <span key={i} style={{ marginRight: 15 }}>
                      {w}
                    </span>
                  ))}
                {/* The accent word keeps the punctuation that follows it ("brand,"). */}
                <span style={{ display: "flex", marginRight: 15 }}>
                  <span style={{ backgroundImage: WARM, backgroundClip: "text", color: "transparent" }}>{h.word}</span>
                  {h.after.match(/^[^\s]*/)?.[0]}
                </span>
                {h.after
                  .replace(/^[^\s]*/, "")
                  .trim()
                  .split(" ")
                  .map((w, i) => (
                    <span key={i} style={{ marginRight: 15 }}>
                      {w}
                    </span>
                  ))}
              </div>
            </div>

            <div style={{ display: "flex", gap: 40, paddingTop: 22, borderTop: "1px solid rgba(255,255,255,0.12)", width: 460 }}>
              {site.hero.stats.map((st) => (
                <div key={st.value} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <div style={{ display: "flex", fontFamily: DISPLAY, fontSize: 28, letterSpacing: -0.8, color: "#fff" }}>{st.value}</div>
                  <div style={{ display: "flex", fontSize: 16, color: "#9b9ba6" }}>{st.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ---------- Right: the Kai Rivers site, desktop + phone ---------- */}
          <div
            style={{
              position: "absolute",
              left: 568,
              top: 64,
              width: 500,
              height: 394,
              display: "flex",
              flexDirection: "column",
              borderRadius: 16,
              overflow: "hidden",
              background: "#fffaf5",
              boxShadow: "0 30px 70px rgba(0,0,0,0.55)",
              border: "1px solid rgba(255,255,255,0.14)",
            }}
          >
            {/* browser bar */}
            <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "10px 12px", background: "#f1ece8" }}>
              <div style={{ width: 9, height: 9, borderRadius: 99, background: "#ff5f57" }} />
              <div style={{ width: 9, height: 9, borderRadius: 99, background: "#febc2e" }} />
              <div style={{ width: 9, height: 9, borderRadius: 99, background: "#28c840" }} />
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  flex: 1,
                  marginLeft: 14,
                  marginRight: 40,
                  padding: "4px 0",
                  borderRadius: 7,
                  background: "#fff",
                  fontSize: 11,
                  color: "#6b6b73",
                }}
              >
                kairivers.com
              </div>
            </div>
            {/* page */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 12,
                padding: "12px 20px",
                color: INK,
                backgroundImage:
                  "radial-gradient(ellipse 300px 140px at 100% 0%, rgba(162,75,255,0.14), rgba(162,75,255,0) 100%), radial-gradient(ellipse 260px 120px at 0% 8%, rgba(255,138,61,0.14), rgba(255,138,61,0) 100%)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8, paddingBottom: 10, borderBottom: "1px solid #f4e0d8" }}>
                <div
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: 99,
                    backgroundImage: "linear-gradient(160deg, #ffc371, #ff5f8f)",
                    border: "2px solid #ff4d6d",
                  }}
                />
                <div style={{ display: "flex", fontFamily: DISPLAY, fontSize: 13 }}>Kai Rivers</div>
                <div style={{ display: "flex", padding: "1px 7px", borderRadius: 99, background: "#ffe1ea", color: "#d6265a", fontSize: 9 }}>2.4M</div>
                <div style={{ display: "flex", flex: 1, justifyContent: "flex-end", gap: 14, fontSize: 10, color: INK, marginRight: 10 }}>
                  <span>Videos</span>
                  <span>Gear</span>
                  <span>Newsletter</span>
                </div>
                <Pill grad size={10}>
                  Work with me
                </Pill>
              </div>

              <div style={{ display: "flex", gap: 16 }}>
                <Thumb w={244} h={137} label="200 KM" mark="SOLO" />
                <div style={{ display: "flex", flexDirection: "column", gap: 7, width: 170 }}>
                  <div style={{ display: "flex", fontSize: 8, letterSpacing: 1, color: "#e8365d" }}>NEW EVERY SUNDAY</div>
                  <div style={{ display: "flex", fontFamily: DISPLAY, fontSize: 19, lineHeight: 1.1, letterSpacing: -0.6 }}>
                    I kayaked 200 km down a wild river, alone
                  </div>
                  <div style={{ display: "flex", fontSize: 8.5, color: "#7a6a85" }}>2.1M views · 4 days ago · 96K likes</div>
                  <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
                    <Pill grad size={9}>
                      Watch now
                    </Pill>
                    <Pill size={9}>Sponsor a video</Pill>
                  </div>
                </div>
              </div>

              {/* sponsor strip */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "12px 16px",
                  borderRadius: 10,
                  color: "#fff",
                  backgroundColor: INK,
                  backgroundImage:
                    "radial-gradient(ellipse 260px 90px at 100% 0%, rgba(162,75,255,0.45), rgba(162,75,255,0) 100%), radial-gradient(ellipse 220px 90px at 0% 100%, rgba(255,138,61,0.4), rgba(255,138,61,0) 100%)",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: 3, flex: 1 }}>
                  <div style={{ display: "flex", fontSize: 11, fontWeight: 700 }}>Sponsor a video</div>
                  <div style={{ display: "flex", fontSize: 8.5, color: "rgba(255,255,255,0.8)" }}>2.4M subscribers · rates in the media kit</div>
                </div>
                <div style={{ display: "flex", gap: 10, fontSize: 9, letterSpacing: 1, color: "rgba(255,255,255,0.75)" }}>
                  <span>RIDGELINE</span>
                  <span>Camp&amp;Co</span>
                </div>
              </div>

              {/* latest videos */}
              <div style={{ display: "flex", gap: 12 }}>
                {[
                  { t: "A night on a glacier", g: "linear-gradient(170deg, #b9c7ff, #ff8fae 70%, #5b3fa8)" },
                  { t: "Sunrise from 4,000 m", g: "linear-gradient(170deg, #ffc371, #ff5f8f 60%, #3a2470)" },
                  { t: "$30 kit vs pro gear", g: "linear-gradient(170deg, #ff9f6b, #c04bd0 65%, #2b1b52)" },
                ].map((v) => (
                  <div key={v.t} style={{ display: "flex", flexDirection: "column", gap: 4, width: 144 }}>
                    <div style={{ display: "flex", height: 52, borderRadius: 6, backgroundImage: v.g }} />
                    <div style={{ display: "flex", fontSize: 8.5, fontWeight: 700 }}>{v.t}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Phone, overlapping the desktop's lower right corner */}
          <div
            style={{
              position: "absolute",
              left: 1004,
              top: 206,
              width: 150,
              height: 318,
              display: "flex",
              padding: 5,
              borderRadius: 26,
              background: "#1a1a1f",
              border: "1px solid rgba(255,255,255,0.18)",
              boxShadow: "0 30px 60px rgba(0,0,0,0.7)",
            }}
          >
            <div
              style={{
                position: "relative",
                flex: 1,
                display: "flex",
                flexDirection: "column",
                gap: 7,
                padding: "34px 9px 0",
                borderRadius: 21,
                overflow: "hidden",
                background: "#fffaf5",
                color: INK,
              }}
            >
              <div style={{ position: "absolute", left: 47, top: 6, width: 46, height: 13, borderRadius: 99, background: "#000" }} />
              <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                <div style={{ width: 13, height: 13, borderRadius: 99, backgroundImage: "linear-gradient(160deg, #ffc371, #ff5f8f)", border: "1.5px solid #ff4d6d" }} />
                <div style={{ display: "flex", fontSize: 8, fontWeight: 700, flex: 1 }}>Kai Rivers</div>
                <Pill grad size={6}>
                  Work with me
                </Pill>
              </div>
              <Thumb w={130} h={73} label="200 KM" mark="SOLO" />
              <div style={{ display: "flex", fontFamily: DISPLAY, fontSize: 10.5, lineHeight: 1.1, letterSpacing: -0.3 }}>
                I kayaked 200 km down a wild river, alone
              </div>
              <div style={{ display: "flex", gap: 4 }}>
                <Pill grad size={6}>
                  Watch now
                </Pill>
                <Pill size={6}>Sponsor a video</Pill>
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 2,
                  marginTop: 3,
                  padding: "8px 9px",
                  borderRadius: 8,
                  color: "#fff",
                  backgroundColor: INK,
                  backgroundImage:
                    "radial-gradient(ellipse 120px 50px at 100% 0%, rgba(162,75,255,0.5), rgba(162,75,255,0) 100%), radial-gradient(ellipse 100px 50px at 0% 100%, rgba(255,138,61,0.45), rgba(255,138,61,0) 100%)",
                }}
              >
                <div style={{ display: "flex", fontSize: 8, fontWeight: 700 }}>Sponsor a video</div>
                <div style={{ display: "flex", fontSize: 6, color: "rgba(255,255,255,0.8)" }}>Rates in the media kit</div>
              </div>
              <div style={{ display: "flex", fontSize: 8, fontWeight: 700, marginTop: 4 }}>Latest videos</div>
              <div style={{ display: "flex", gap: 5 }}>
                <div style={{ display: "flex", width: 70, height: 40, borderRadius: 5, backgroundImage: "linear-gradient(170deg, #b9c7ff, #ff8fae 70%, #5b3fa8)" }} />
                <div style={{ display: "flex", width: 50, height: 40, borderRadius: 5, backgroundImage: "linear-gradient(170deg, #ffc371, #ff5f8f 60%, #3a2470)" }} />
              </div>

              {/* the collab request */}
              <div
                style={{
                  position: "absolute",
                  left: 6,
                  right: 6,
                  top: 26,
                  display: "flex",
                  gap: 6,
                  padding: 7,
                  borderRadius: 12,
                  background: "rgba(245,245,247,0.98)",
                  boxShadow: "0 10px 24px rgba(0,0,0,0.35)",
                }}
              >
                <div
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: 5,
                    backgroundImage: "linear-gradient(180deg, #4fa3ff, #1a6dff)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 1.5, flex: 1, color: "#111" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 6, color: "#6b6b73" }}>
                    <span>MAIL</span>
                    <span>now</span>
                  </div>
                  <div style={{ display: "flex", fontSize: 7, fontWeight: 700 }}>{n.title}</div>
                  <div style={{ display: "flex", fontSize: 6.5, color: "#3a3a40" }}>{n.text}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    { ...ogSize, fonts: [{ name: DISPLAY, data: spaceGrotesk, weight: 700, style: "normal" }] },
  );
}
