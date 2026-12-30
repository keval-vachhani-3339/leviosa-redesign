import type { PressItem } from "@/content/press";
import type { Dict, Locale } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";

const orgId = `${siteUrl}/#organization`;
const websiteId = `${siteUrl}/#website`;
const inLanguage: Record<Locale, string> = { is: "is-IS", en: "en-GB" };

export const socialProfiles = ["https://www.facebook.com/leviosaehr/", "https://www.linkedin.com/company/leviosa-ehr"];

/** The company and the website: on every page. Only facts stated on leviosa.is. */
export function organizationSchema(lang: Locale, dict: Dict) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": orgId,
      name: "Leviosa",
      legalName: "Leviosa ehf.",
      url: siteUrl,
      logo: `${siteUrl}/apple-icon`,
      email: "info@leviosa.is",
      foundingDate: "2019",
      description: dict.seo.home.description,
      address: { "@type": "PostalAddress", addressCountry: "IS" },
      areaServed: { "@type": "Country", name: "Iceland" },
      sameAs: socialProfiles,
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": websiteId,
      name: "Leviosa",
      url: `${siteUrl}/${lang}`,
      inLanguage: inLanguage[lang],
      publisher: { "@id": orgId },
    },
  ];
}

/** The product, on Home. No price or rating: none is published, so none is claimed. */
export function softwareSchema(lang: Locale, dict: Dict) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Leviosa",
    url: `${siteUrl}/${lang}`,
    applicationCategory: "HealthApplication",
    applicationSubCategory: lang === "is" ? "Sjúkraskrárkerfi og stofukerfi" : "EHR and practice management software",
    operatingSystem: "Web",
    description: dict.seo.home.description,
    inLanguage: inLanguage[lang],
    featureList: [...dict.roles.tabs.flatMap((t) => t.points), ...dict.integrations.items],
    publisher: { "@id": orgId },
  };
}

/** Questions and answers, as shown on the page. */
export function faqSchema(lang: Locale, items: readonly { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: inLanguage[lang],
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

/** The About page and the people on it. */
export function aboutSchema(lang: Locale, dict: Dict) {
  const t = dict.aboutPage;
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: `${siteUrl}/${lang}/about`,
    name: dict.seo.about.title,
    description: dict.seo.about.description,
    inLanguage: inLanguage[lang],
    about: { "@id": orgId },
    mainEntity: t.people.map((p) => ({
      "@type": "Person",
      name: p.name,
      jobTitle: p.role,
      description: p.bio,
      image: `${siteUrl}${p.photo}`,
      sameAs: [p.linkedin],
      worksFor: { "@id": orgId },
    })),
  };
}

/** Independent coverage of Leviosa, linked to the original publishers. */
export function pressSchema(lang: Locale, dict: Dict, items: readonly PressItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: dict.aboutPage.press.title,
    inLanguage: inLanguage[lang],
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": item.kind === "video" ? "VideoObject" : item.kind === "opinion" ? "OpinionNewsArticle" : "NewsArticle",
        ...(item.kind === "video" ? { name: item.title } : { headline: item.title }),
        description: item.excerpt,
        url: item.url,
        inLanguage: inLanguage[item.lang],
        publisher: { "@type": "Organization", name: item.publisher },
        about: { "@id": orgId },
        ...(item.year ? { datePublished: String(item.year) } : {}),
      },
    })),
  };
}
