import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClinicDoodles, doodleSets } from "@/components/site/ClinicDoodles";
import { ButtonLink, buttonClasses } from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Container";
import { Tag } from "@/components/ui/Tag";
import { getDict, hasLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? { title: getDict(lang).aboutPage.metaTitle } : {};
}

// Avatar colours follow the extended palette. Initials stand in until official photos are supplied.
const avatarTones = ["bg-brand text-white", "bg-sky text-ink", "bg-mint text-ink"];

function initials(name: string) {
  const parts = name.split(" ");
  return `${parts[0][0]}${parts[parts.length - 1][0]}`;
}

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

      <Section labelledBy="story-title">
        <Container>
          <h2 id="story-title" className="display display-play text-[clamp(2rem,3.6vw,3rem)] text-ink">
            {t.storyTitle}
          </h2>
          {/* A real sequence, so it is an ordered list with a connecting line */}
          <ol className="relative mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            <span aria-hidden="true" className="absolute top-5 right-0 left-5 hidden h-0.5 bg-line lg:block" />
            {t.story.map((step, i) => (
              <li key={step.title} className="relative">
                <span className="relative grid size-10 place-items-center rounded-full bg-brand font-display text-lg font-semibold text-white ring-8 ring-white">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section labelledBy="team-title" className="bg-paper">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2 id="team-title" className="display display-play text-[clamp(2rem,3.6vw,3rem)] text-ink">
                {t.teamTitle}
              </h2>
              <p className="mt-3 text-lg text-muted">{t.teamLead}</p>
            </div>
            <Tag tone="notice" className="self-start lg:self-auto">
              {t.photoNote}
            </Tag>
          </div>

          <ul className="mt-6 flex flex-wrap gap-2">
            {t.disciplines.map((d) => (
              <li key={d} className="rounded-pill bg-white px-4 py-1.5 text-[0.9375rem] font-medium ring-1 ring-line">
                {d}
              </li>
            ))}
          </ul>

          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {t.people.map((p, i) => (
              <li key={p.name} className="group flex flex-col rounded-card bg-white p-6 ring-1 ring-line transition-shadow duration-(--duration-base) hover:shadow-[0_20px_40px_-28px_rgb(55_10_158/0.45)] sm:p-8">
                <span
                  aria-hidden="true"
                  className={`grid size-20 place-items-center rounded-2xl font-display text-2xl font-semibold transition-transform duration-(--duration-base) ease-(--ease-out-soft) group-hover:-rotate-3 ${avatarTones[i % avatarTones.length]}`}
                >
                  {initials(p.name)}
                </span>
                <h3 className="display mt-6 text-2xl leading-tight text-ink">{p.name}</h3>
                <p className="mt-1 font-semibold text-brand">{p.role}</p>
                <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted">{p.bio}</p>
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
