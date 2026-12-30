import type { Metadata } from "next";
import { Fraunces, Schibsted_Grotesk } from "next/font/google";
import { notFound } from "next/navigation";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationSchema } from "@/lib/schema";
import { siteUrl } from "@/lib/site";
import { getDict, hasLocale, locales } from "@/lib/i18n";
import "../globals.css";

// Two families, clearly distinct. Both cover Icelandic (þ, ð, æ, ö) in the latin subset.
// Fraunces: variable serif with soft, humane curves (the "care" side; evolves the serif on leviosa.is).
// Schibsted Grotesk: a Nordic grotesk made for dense, fast-to-read news UI (the "clinical speed" side).
const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  variable: "--font-fraunces",
  axes: ["SOFT", "WONK", "opsz"],
  display: "swap",
});
const schibsted = Schibsted_Grotesk({
  subsets: ["latin", "latin-ext"],
  variable: "--font-schibsted",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = getDict(lang);
  return {
    title: { default: dict.meta.title, template: `%s | Leviosa` },
    description: dict.meta.description,
    metadataBase: new URL(siteUrl),
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDict(lang);

  return (
    <html lang={lang} className={`${fraunces.variable} ${schibsted.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-50 rounded-pill bg-brand px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {dict.common.skip}
        </a>
        <Header lang={lang} dict={dict} />
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <Footer lang={lang} dict={dict} />
        <JsonLd data={organizationSchema(lang, dict)} />
      </body>
    </html>
  );
}
