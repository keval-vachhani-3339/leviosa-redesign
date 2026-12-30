/**
 * Absolute site origin for sitemap.xml, robots.txt and metadata.
 * Set NEXT_PUBLIC_SITE_URL in production; on Vercel the production domain is picked up automatically.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/$/, "");

/** Public pages, without the locale prefix. The design system page is internal and left out on purpose. */
export const publicPaths = ["", "/about", "/login", "/demo"] as const;
