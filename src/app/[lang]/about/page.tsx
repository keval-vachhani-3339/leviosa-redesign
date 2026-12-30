import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ClinicDoodles, doodleSets } from "@/components/site/ClinicDoodles";
import { PartnerBand } from "@/components/site/PartnerBand";
import { PressList } from "@/components/site/PressList";
import { press } from "@/content/press";
import { StoryScroll } from "@/components/site/story/StoryScroll";
import { ButtonLink, buttonClasses } from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Container";
import { fill, getDict, hasLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { aboutSchema, pressSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { seo } = getDict(lang);
  const { title, description } = seo.about;
  return pageMetadata({ lang, path: "/about", title, description, imageAlt: seo.ogAlt });
}

// Each headshot gets a ring from the extended palette.
const photoRings = ["ring-brand-soft", "ring-sky-soft", "ring-mint-soft"];

/**
 * Story and team merged into one page (the IA merges leviosa.is/story and /team).
 * Facts and bios come from the current site; nothing is added beyond what it states.
 */
export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDict(lang);
  const t = dict.aboutPage;

  return (
    <>
      <JsonLd data={[aboutSchema(lang, dict), pressSchema(lang, dict, press)]} />
      <div className="relative isolate overflow-hidden bg-paper">
        <ClinicDoodles items={doodleSets.page} />
        <Container className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div>
            <h1 className="display display-play anim-settle text-[clamp(2.3rem,4.8vw,3.75rem)] text-brand text-balance">{t.title}</h1>
            <p className="mt-6 max-w-[38rem] text-lg text-muted sm:text-xl">{t.lead}</p>
          </div>
          <div className="rounded-card bg-white p-6 ring-1 ring-line sm:p-8">
            <dl className="divide-y divide-line">
              {t.facts.map((f, i) => (
                <div key={f.label} className="flex items-start gap-4 py-4 first:pt-0 last:pb-0">
                  <span aria-hidden="true" className={`mt-1.5 size-3 shrink-0 rounded-full ${["bg-brand", "bg-mint", "bg-sun"][i]}`} />
                  <div>
                    <dt className="text-sm text-muted">{f.label}</dt>
                    <dd className="mt-0.5 font-semibold text-ink">{f.value}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-xs text-muted">{t.source}</p>
          </div>
        </Container>
      </div>

      {/* Pins while scrolling and reveals one story step at a time, the same engine as the workflow on Home. */}
      <section aria-labelledby="story-title" className="bg-white">
        <StoryScroll dict={dict} />
      </section>

      {/* Press coverage from leviosa.is, linking to the original articles */}
      <Section id="media" labelledBy="media-title" className="scroll-mt-18 bg-paper">
        <Container>
          <div className="max-w-2xl">
            <h2 id="media-title" className="display display-play text-[clamp(2rem,3.6vw,3rem)] text-ink">
              {t.press.title}
            </h2>
            <p className="mt-3 text-lg text-muted">{t.press.lead}</p>
          </div>
          <PressList items={press} dict={dict} lang={lang} className="mt-10" />
        </Container>
      </Section>

      <PartnerBand dict={dict} />

      {/* 1. The whole company: text and group photo side by side, like leviosa.is/team's first section */}
      <Section labelledBy="team-title" className="bg-paper">
        <Container className="grid items-center gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div>
            <h2 id="team-title" className="display display-play text-[clamp(2rem,3.6vw,3rem)] text-ink">
              {t.teamTitle}
            </h2>
            {t.teamBody.map((para) => (
              <p key={para} className="mt-4 max-w-xl text-lg text-muted">
                {para}
              </p>
            ))}
            <ul className="mt-7 flex flex-wrap gap-2">
              {t.disciplines.map((d) => (
                <li key={d} className="rounded-pill bg-white px-4 py-1.5 text-[0.9375rem] font-medium ring-1 ring-line">
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <span aria-hidden="true" className="absolute -right-3 -bottom-3 h-2/3 w-2/3 rounded-card bg-mint sm:-right-5 sm:-bottom-5" />
            <Image
              src="/team/leviosa-team.webp"
              alt={t.groupPhotoAlt}
              width={1080}
              height={720}
              sizes="(min-width: 1024px) 680px, 100vw"
              className="relative h-auto w-full rounded-card shadow-[0_30px_60px_-36px_rgb(23_11_59/0.55)]"
            />
          </div>
        </Container>
      </Section>

      {/* 2. The people: headshot, role, bio and LinkedIn, like leviosa.is/team's second section */}
      <Section labelledBy="people-title">
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="people-title" className="display display-play text-[clamp(1.8rem,3vw,2.5rem)] text-ink">
                {t.peopleTitle}
              </h2>
              <p className="mt-2 text-lg text-muted">{t.peopleLead}</p>
            </div>
            <a href="mailto:info@leviosa.is" className="font-semibold text-brand underline decoration-mint decoration-2 underline-offset-4 hover:decoration-brand">
              info@leviosa.is
            </a>
          </div>

          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {t.people.map((p, i) => (
              <li key={p.name} className="flex flex-col rounded-card bg-white p-6 ring-1 ring-line sm:p-8">
                {/* Empty alt: the name is the next thing a screen reader hears */}
                <Image
                  src={p.photo}
                  alt=""
                  width={96}
                  height={96}
                  className={`size-24 rounded-2xl object-cover ring-4 ring-offset-2 ${photoRings[i % photoRings.length]}`}
                />
                <h3 className="display mt-6 text-2xl leading-tight text-ink">{p.name}</h3>
                <p className="mt-1 font-semibold text-brand">{p.role}</p>
                <p className="mt-4 flex-1 text-[0.9375rem] leading-relaxed text-muted">{p.bio}</p>
                <a
                  href={p.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={fill(t.linkedin, { name: p.name })}
                  className="mt-6 inline-flex min-h-11 items-center gap-2 self-start rounded-pill px-3 -ml-3 text-[0.9375rem] font-semibold text-brand hover:bg-brand-soft"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-current">
                    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
                  </svg>
                  LinkedIn
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="relative isolate overflow-hidden rounded-card bg-ink px-6 py-12 text-white on-dark sm:px-12 sm:py-14">
            <ClinicDoodles items={doodleSets.band} />
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <h2 className="display text-[clamp(1.8rem,3vw,2.5rem)]">{t.contactTitle}</h2>
                <p className="mt-3 text-white/80">{t.contactBody}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href="mailto:info@leviosa.is" className={buttonClasses("inverse", "lg")}>
                  {t.contactCta}
                </a>
                <ButtonLink href={`/${lang}/demo`} size="lg" className="bg-mint text-ink hover:bg-white hover:text-brand">
                  {dict.common.bookDemo}
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
