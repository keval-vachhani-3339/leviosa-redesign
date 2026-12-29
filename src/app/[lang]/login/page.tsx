import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClinicFinder } from "@/components/site/ClinicFinder";
import { buttonClasses } from "@/components/ui/Button";
import { ClinicDoodles, doodleSets } from "@/components/site/ClinicDoodles";
import { Container } from "@/components/ui/Container";
import { Tag } from "@/components/ui/Tag";
import { getDict, hasLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/login">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? { title: getDict(lang).common.login } : {};
}

/**
 * Chosen as the additional page because it solves the one problem with evidence behind it:
 * Support gets weekly emails from patients who can't find where to log in or book.
 * It routes two very different visitors (clinic staff, patients) in one decision.
 */
export default async function LoginPage({ params }: PageProps<"/[lang]/login">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDict(lang);
  const t = dict.login;

  return (
    <div className="relative isolate bg-paper">
      <ClinicDoodles items={doodleSets.page} />
      <Container className="py-14 sm:py-20">
        <h1 className="display display-play anim-settle text-[clamp(2.4rem,5vw,3.75rem)] text-brand">{t.title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">{t.lead}</p>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <section aria-labelledby="staff-title" className="rounded-card bg-white p-6 ring-1 ring-line sm:p-10">
            <span aria-hidden="true" className="grid size-12 place-items-center rounded-full bg-brand-soft text-brand">
              <svg viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-[1.8]">
                <rect x="3.5" y="5" width="17" height="15" rx="2" />
                <path d="M3.5 10h17M8 3v4M16 3v4" strokeLinecap="round" />
              </svg>
            </span>
            <h2 id="staff-title" className="display mt-5 text-3xl text-ink">{t.staffTitle}</h2>
            <p className="mt-2 mb-6 text-muted">{t.staffBody}</p>
            <ClinicFinder dict={dict} />
          </section>

          <section id="patients" aria-labelledby="patients-title" className="scroll-mt-24 rounded-card bg-white p-6 ring-1 ring-line sm:p-10">
            <span aria-hidden="true" className="grid size-12 place-items-center rounded-full bg-mint-soft text-mint-ink">
              <svg viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-[1.8]">
                <circle cx="12" cy="8" r="4" />
                <path d="M4.5 20c1.2-3.8 4-5.8 7.5-5.8s6.3 2 7.5 5.8" strokeLinecap="round" />
              </svg>
            </span>
            <h2 id="patients-title" className="display mt-5 text-3xl text-ink">{t.patientTitle}</h2>
            <p className="mt-2 text-muted">{t.patientBody}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {/* Placeholder: the real patient portal URL is not public on leviosa.is */}
              <a href="#patients" className={buttonClasses("primary", "lg")}>
                {t.portalCta}
              </a>
              <a href="#faq" className={buttonClasses("secondary", "lg")}>
                {t.bookCta}
              </a>
            </div>
            <p className="mt-5">
              <Tag tone="notice">{t.portalNote}</Tag>
            </p>
          </section>
        </div>

        <section id="faq" aria-labelledby="faq-title" className="mt-16 max-w-3xl scroll-mt-24">
          <h2 id="faq-title" className="display text-3xl text-ink">{t.faqTitle}</h2>
          <div className="mt-6 divide-y divide-line rounded-card bg-white ring-1 ring-line">
            {t.faq.map((item) => (
              <details key={item.q} className="group px-6">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5 shrink-0 fill-none stroke-brand stroke-2 transition-transform duration-(--duration-base) group-open:rotate-45">
                    <path d="M10 4v12M4 10h12" strokeLinecap="round" />
                  </svg>
                </summary>
                <p className="anim-fade pb-5 text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </Container>
    </div>
  );
}
