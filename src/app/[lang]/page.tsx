import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductMock } from "@/components/site/ProductMock";
import { RoleTabs } from "@/components/site/RoleTabs";
import { ButtonLink } from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Container";
import { Tag } from "@/components/ui/Tag";
import { getDict, hasLocale } from "@/lib/i18n";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDict(lang);

  return (
    <>
      {/* Hero: what it is (in the words clinics search for), who it's for, the two actions. */}
      <div className="relative overflow-hidden">
        <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 hidden w-[44%] rounded-bl-[3rem] bg-brand-soft lg:block" />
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

      {/* The December 2026 mandate is the reason clinics are evaluating now. */}
      <div className="on-dark bg-brand text-white">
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

      <Section id="workflow" labelledBy="workflow-title" className="bg-paper">
        <Container>
          <div className="max-w-2xl">
            <h2 id="workflow-title" className="display display-play text-[clamp(2rem,3.6vw,3rem)] text-ink">
              {dict.flow.title}
            </h2>
            <p className="mt-3 text-lg text-muted">{dict.flow.lead}</p>
          </div>

          {/* A real sequence, so numbers carry meaning. Vertical on mobile, horizontal on desktop. */}
          <ol className="relative mt-12 grid gap-6 lg:grid-cols-7 lg:gap-4">
            <span aria-hidden="true" className="absolute top-5 bottom-5 left-5 w-0.5 bg-line lg:top-5 lg:right-[7%] lg:bottom-auto lg:left-[7%] lg:h-0.5 lg:w-auto" />
            {dict.flow.steps.map((step, i) => (
              <li key={step.title} className="group relative grid content-start grid-cols-[2.5rem_1fr] gap-4 lg:grid-cols-1 lg:gap-3">
                <span className="relative grid size-10 place-items-center rounded-full bg-white font-display text-lg font-semibold text-brand ring-2 ring-line transition-[background-color,color,box-shadow] duration-(--duration-base) group-hover:bg-brand group-hover:text-white group-hover:ring-brand">
                  {i + 1}
                </span>
                <span>
                  <span className="block font-semibold leading-snug text-ink">{step.title}</span>
                  <span className="mt-1 block text-[0.9375rem] leading-relaxed text-muted">{step.body}</span>
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-16 flex flex-col gap-4 rounded-card bg-white p-6 ring-1 ring-line sm:p-8 lg:flex-row lg:items-center lg:justify-between">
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
      </Section>

      <Section id="about" labelledBy="about-title">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 id="about-title" className="display display-play text-[clamp(2rem,3.6vw,3rem)] text-ink">
              {dict.about.title}
            </h2>
            <p className="mt-5 max-w-[36rem] text-lg leading-relaxed">{dict.about.body}</p>
            <p className="mt-3 text-sm text-muted">{dict.about.source}</p>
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

      <Section className="pt-0">
        <Container>
          <div className="relative overflow-hidden rounded-card bg-brand-soft px-6 py-12 sm:px-12 sm:py-16">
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
