import Link from "next/link";
import { notFound } from "next/navigation";
import { ClinicDoodles, doodleSets } from "@/components/site/ClinicDoodles";
import { PartnerBand } from "@/components/site/PartnerBand";
import { ProductMock } from "@/components/site/ProductMock";
import { RoleTabs } from "@/components/site/RoleTabs";
import { TryDemo } from "@/components/site/TryDemo";
import { WorkflowScroll } from "@/components/site/workflow/WorkflowScroll";
import { ButtonLink } from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Container";
import { FaqList } from "@/components/ui/FaqList";
import { PressList } from "@/components/site/PressList";
import { press } from "@/content/press";
import { Tag } from "@/components/ui/Tag";
import { getDict, hasLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { faqSchema, softwareSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import type { Metadata } from "next";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { seo } = getDict(lang);
  const { title, description } = seo.home;
  return pageMetadata({ lang, path: "", title, description, absoluteTitle: true, imageAlt: seo.ogAlt });
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDict(lang);

  return (
    <>
      <JsonLd data={[softwareSchema(lang, dict), faqSchema(lang, dict.homeFaq.items)]} />
      {/* Hero: what it is (in the words clinics search for), who it's for, the two actions. */}
      <div className="relative isolate overflow-hidden">
        <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 hidden w-[44%] rounded-bl-[3rem] bg-brand-soft lg:block" />
        <ClinicDoodles items={doodleSets.hero} />
        <Container className="grid items-center gap-14 pt-10 pb-20 sm:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pb-28">
          <div>
            <h1 className="display display-play anim-settle text-[clamp(2.4rem,5.4vw,4.1rem)] text-brand text-balance">
              {dict.hero.title}
            </h1>
            <p className="mt-6 max-w-[34rem] text-lg text-muted sm:text-xl">{dict.hero.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={`/${lang}/demo`} size="lg">
                {dict.common.bookDemo}
              </ButtonLink>
              <ButtonLink href={`/${lang}#workflow`} size="lg" variant="secondary">
                {dict.hero.secondary}
              </ButtonLink>
            </div>
            <p className="mt-10 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-line pt-5 text-[0.9375rem]">
              <span className="text-muted">{dict.hero.patientHint}</span>
              <Link href={`/${lang}/login#patients`} className="font-semibold text-brand underline decoration-mint decoration-2 underline-offset-4 hover:decoration-brand">
                {dict.hero.patientLink}
              </Link>
            </p>
          </div>
          <ProductMock dict={dict} />
        </Container>
      </div>

      {/* Who backs Leviosa, right where a buyer asks "is this company real?" */}
      <PartnerBand dict={dict} />

      {/* The December 2026 mandate is the reason clinics are evaluating now. */}
      <div className="on-dark relative isolate overflow-hidden bg-brand text-white">
        <ClinicDoodles items={doodleSets.band} />
        <Container className="flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <h2 className="display text-2xl sm:text-3xl">{dict.mandate.title}</h2>
            <p className="mt-2 text-white/85">{dict.mandate.body}</p>
          </div>
          <ButtonLink href={`/${lang}/demo`} variant="inverse" size="lg" className="self-start md:self-auto">
            {dict.mandate.cta}
          </ButtonLink>
        </Container>
      </div>

      {/* Try it yourself: three clicks through booking, check-in and invoicing */}
      <Section id="try" labelledBy="try-title" className="bg-paper">
        <Container>
          <TryDemo dict={dict} lang={lang} />
        </Container>
      </Section>

      <Section id="solution" labelledBy="solution-title">
        <Container>
          <div className="max-w-2xl">
            <h2 id="solution-title" className="display display-play text-[clamp(2rem,3.6vw,3rem)] text-ink">
              {dict.roles.title}
            </h2>
            <p className="mt-3 text-lg text-muted">{dict.roles.lead}</p>
          </div>
          <RoleTabs dict={dict} className="mt-10" />
        </Container>
      </Section>

      {/* Pins while scrolling and reveals one step at a time (WorkflowScroll), then releases into the next section. */}
      <section id="workflow" aria-labelledby="workflow-title" className="scroll-mt-18 bg-paper">
        <WorkflowScroll dict={dict} />
        <Container className="pb-16 sm:pb-24">
          <div className="flex flex-col gap-4 rounded-card bg-white p-6 ring-1 ring-line sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <h3 className="max-w-sm text-lg font-semibold">{dict.integrations.title}</h3>
            <ul className="flex flex-wrap gap-2">
              {dict.integrations.items.map((item) => (
                <li key={item} className="inline-flex min-h-10 items-center gap-2 rounded-pill bg-mint-soft px-4 text-[0.9375rem] font-medium text-ink">
                  <span aria-hidden="true" className="size-2 rounded-full bg-mint-ink" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <Section id="about" labelledBy="about-title">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 id="about-title" className="display display-play text-[clamp(2rem,3.6vw,3rem)] text-ink">
              {dict.about.title}
            </h2>
            <p className="mt-5 max-w-[36rem] text-lg leading-relaxed">{dict.about.body}</p>
            <p className="mt-3 text-sm text-muted">{dict.about.source}</p>
            <ButtonLink href={`/${lang}/about`} variant="secondary" className="mt-8">
              {dict.aboutPage.homeLink}
            </ButtonLink>
          </div>
          <div className="flex flex-col gap-6">
            <figure className="rounded-card border-2 border-dashed border-line p-6 sm:p-8">
              <Tag tone="notice">{dict.common.placeholder}</Tag>
              <blockquote className="display mt-4 text-2xl text-muted">“{dict.about.quote}”</blockquote>
            </figure>
            <div className="rounded-card border-2 border-dashed border-line p-6 sm:p-8">
              <Tag tone="notice">{dict.common.placeholder}</Tag>
              <h3 className="mt-4 text-lg font-semibold">{dict.security.title}</h3>
              <p className="mt-2 text-muted">{dict.security.body}</p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Three press items as proof, with the full list on About */}
      <Section labelledBy="media-title" className="pt-0">
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 id="media-title" className="display display-play text-[clamp(1.8rem,3vw,2.5rem)] text-ink">
              {dict.aboutPage.press.homeTitle}
            </h2>
            <Link href={`/${lang}/about#media`} className="font-semibold text-brand underline decoration-mint decoration-2 underline-offset-4 hover:decoration-brand">
              {dict.aboutPage.press.homeLink}
            </Link>
          </div>
          <PressList items={press.slice(0, 4)} dict={dict} lang={lang} className="mt-8" />
        </Container>
      </Section>

      {/* Buyer questions, answered in plain words. Same text is in the FAQPage structured data above. */}
      <Section id="faq" labelledBy="faq-title" className="bg-paper">
        <Container className="grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
          <h2 id="faq-title" className="display display-play text-[clamp(2rem,3.6vw,3rem)] text-ink lg:sticky lg:top-28 lg:self-start">
            {dict.homeFaq.title}
          </h2>
          <FaqList items={dict.homeFaq.items} />
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="relative isolate overflow-hidden rounded-card bg-brand-soft px-6 py-12 sm:px-12 sm:py-16">
            <ClinicDoodles items={doodleSets.cta} />
            <svg aria-hidden="true" viewBox="0 0 200 200" className="absolute -right-10 -bottom-16 w-56 opacity-90 sm:w-72">
              <path d="M40 30v110h120" fill="none" stroke="var(--color-mint)" strokeWidth="36" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div className="relative max-w-xl">
              <h2 className="display display-play text-[clamp(2rem,3.6vw,3rem)] text-brand">{dict.finalCta.title}</h2>
              <p className="mt-4 text-lg text-ink/85">{dict.finalCta.body}</p>
              <ButtonLink href={`/${lang}/demo`} size="lg" className="mt-8">
                {dict.common.bookDemo}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
