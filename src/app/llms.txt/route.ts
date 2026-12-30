import { en } from "@/content/en";
import { is } from "@/content/is";
import { press } from "@/content/press";
import { socialProfiles } from "@/lib/schema";
import { siteUrl } from "@/lib/site";

/**
 * /llms.txt (llmstxt.org): a plain-text summary for AI assistants. It says what Leviosa is, who it is for and where
 * each page lives, in English and Icelandic. Built from the same copy as the site, so the facts never drift apart.
 * It reads no request data, so Next.js prerenders it at build time.
 */
export function GET() {
  const u = (path: string) => `${siteUrl}${path}`;
  const qa = (items: readonly { q: string; a: string }[]) => items.map((i) => `### ${i.q}\n${i.a}`).join("\n\n");

  const body = `# Leviosa

> ${en.seo.home.description} Founded in 2019 by an emergency physician; more than 60 healthcare professionals are shareholders. Icelandic is the primary language of the site; every page also exists in English.

Leviosa (Leviosa ehf.) is an Icelandic healthtech company. Its cloud-based EHR and practice management system covers online appointment booking, electronic health records with clinical documentation templates, digital questionnaires, e-prescriptions, invoicing, electronic claims to Icelandic Health Insurance (Sjúkratryggingar Íslands) and a patient portal (Mínar síður). It is for private medical clinics, specialist clinics, psychology practices and independent healthcare practitioners in Iceland.

Digital medical records are mandatory in Iceland from 1 December 2026: Act No. 81/2025 amended the Medical Records Act No. 55/2009 so that every healthcare provider must keep records in a digital medical record system.

Á íslensku: ${is.homeFaq.items[1].a}

## Pages (English)
- [Home](${u("/en")}): ${en.seo.home.description}
- [About, story and team](${u("/en/about")}): ${en.seo.about.description}
- [Log in for clinics and patients](${u("/en/login")}): ${en.seo.login.description}
- [Book a demo](${u("/en/demo")}): ${en.seo.demo.description}

## Síður (íslenska)
- [Forsíða](${u("/is")}): ${is.seo.home.description}
- [Um Leviosa](${u("/is/about")}): ${is.seo.about.description}
- [Innskráning](${u("/is/login")}): ${is.seo.login.description}
- [Bóka kynningu](${u("/is/demo")}): ${is.seo.demo.description}

## Integrations
${en.integrations.items.map((i) => `- ${i}`).join("\n")}

## Team
${en.aboutPage.people.map((p) => `- ${p.name}, ${p.role}: ${p.bio}`).join("\n")}

## In the media
${press.map((p) => `- [${p.title}](${p.url}) (${p.publisher}${p.year ? `, ${p.year}` : ""}${p.lang === "is" ? ", in Icelandic" : ""})`).join("\n")}

## Common questions
${qa(en.homeFaq.items)}

## Algengar spurningar (íslenska)
${qa(is.homeFaq.items)}

## Contact
- Email: info@leviosa.is
${socialProfiles.map((s) => `- ${s}`).join("\n")}

## Optional
- [Sitemap](${u("/sitemap.xml")})
`;

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
