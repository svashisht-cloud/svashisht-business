// The site's absolute URL: NEXT_PUBLIC_SITE_URL (https://fortesolutions.in in
// production), else Vercel's production URL, else localhost.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const absolute = (path: string) => new URL(path, siteUrl).toString();
