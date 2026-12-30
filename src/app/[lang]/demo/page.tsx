import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DemoFlow } from "@/components/demo/DemoFlow";
import { ClinicDoodles, doodleSets } from "@/components/site/ClinicDoodles";
import { Container } from "@/components/ui/Container";
import { getDict, hasLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/demo">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { seo } = getDict(lang);
  const { title, description } = seo.demo;
  return pageMetadata({ lang, path: "/demo", title, description, imageAlt: seo.ogAlt });
}

export default async function DemoPage({ params }: PageProps<"/[lang]/demo">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDict(lang);

  return (
    <div className="relative isolate bg-paper">
      <ClinicDoodles items={doodleSets.page} />
      <Container className="grid gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h1 className="display display-play anim-settle text-[clamp(2.4rem,5vw,3.75rem)] text-brand">{dict.demo.title}</h1>
          <p className="mt-4 text-lg text-muted">{dict.demo.lead}</p>
          <ul className="mt-8 space-y-3">
            {dict.roles.tabs[0].points.slice(0, 3).map((p) => (
              <li key={p} className="flex gap-3 text-[0.9375rem]">
                <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-mint-ink" />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <DemoFlow dict={dict} lang={lang} />
      </Container>
    </div>
  );
}
