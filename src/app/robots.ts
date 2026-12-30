import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";

/** /robots.txt: everything is crawlable except the internal design system page; points to the sitemap. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: locales.map((l) => `/${l}/design-system`) },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
