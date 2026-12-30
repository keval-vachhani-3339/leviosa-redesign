import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";

/**
 * AI search and answer crawlers, named so it is explicit that they may read the site (AEO). "*" already allows them;
 * a named group makes the intent visible and survives a future tightening of the "*" rule.
 */
const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "ClaudeBot",
  "Claude-SearchBot",
  "Google-Extended",
  "Applebot-Extended",
];

/** /robots.txt: everything is crawlable except the internal design system page; points to the sitemap. */
export default function robots(): MetadataRoute.Robots {
  const disallow = locales.map((l) => `/${l}/design-system`);
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      { userAgent: aiCrawlers, allow: "/", disallow },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
