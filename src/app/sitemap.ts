import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";
import { publicPaths, siteUrl } from "@/lib/site";

/**
 * /sitemap.xml: every public page in Icelandic and English. Each entry lists both language versions
 * (hreflang alternates), so search engines show Icelandic visitors /is and others /en.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return publicPaths.flatMap((path) =>
    locales.map((lang) => ({
      url: `${siteUrl}/${lang}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : path === "/demo" ? 0.9 : 0.7,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}${path}`])),
      },
    })),
  );
}
