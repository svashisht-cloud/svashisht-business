import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/siteUrl";
import { MobileCta } from "@/components/MobileCta";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

// Three typefaces: Inter (body), Space Grotesk (headings), JetBrains Mono
// (labels and buttons). The Sora logo is drawn as SVG (components/Logo.tsx).
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: site.seo.title,
  description: site.seo.description,
  alternates: { canonical: "/" },
  // Google Search Console's HTML-tag check; not needed if the domain is verified by DNS.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    // Bing Webmaster Tools (ChatGPT search and Copilot draw on Bing's index).
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
  icons: [
    // PNGs for search results and phones, which may not use the SVGs.
    { rel: "icon", url: "/brand/forte-icon-96.png", type: "image/png", sizes: "96x96" },
    { rel: "apple-touch-icon", url: "/brand/forte-apple-icon-180.png", sizes: "180x180" },
    { rel: "icon", url: "/brand/forte-icon-sora-dark.svg", type: "image/svg+xml", media: "(prefers-color-scheme: light)" },
    { rel: "icon", url: "/brand/forte-icon-sora-light.svg", type: "image/svg+xml", media: "(prefers-color-scheme: dark)" },
  ],
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    locale: "en_US",
    title: site.seo.shareTitle,
    description: site.seo.description,
  },
  twitter: {
    card: "summary_large_image",
    title: site.seo.shareTitle,
    description: site.seo.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#08080A",
  // Lets the page use the whole screen on notched phones; the frame, header and
  // phone bar pad themselves with env(safe-area-inset-*) (0 on desktop).
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        {/* Apply a saved light theme before first paint (dark is the default). */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch(e){}`,
          }}
        />
        {/* A refresh starts at the top: no restored scroll position, and no jump to a
            #section left in the URL. Links shared with a #section still work. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var n=performance.getEntriesByType("navigation")[0];if(n&&n.type==="reload"){history.scrollRestoration="manual";if(location.hash)history.replaceState(null,"",location.pathname+location.search)}}catch(e){}`,
          }}
        />
      </head>
      <body>
        <SiteHeader />
        {children}
        <MobileCta />
        {/* Vercel Web Analytics: cookieless page views and referrers (e.g. chatgpt.com). */}
        <Analytics />
      </body>
    </html>
  );
}
