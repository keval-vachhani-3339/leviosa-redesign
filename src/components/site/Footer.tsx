import Link from "next/link";
import type { Dict, Locale } from "@/lib/i18n";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";

export function Footer({ lang, dict }: { lang: Locale; dict: Dict }) {
  const cols = [
    {
      title: dict.footer.product,
      links: [
        { href: `/${lang}/demo`, label: dict.common.bookDemo },
        { href: `/${lang}/login`, label: dict.common.login },
        { href: `/${lang}#solution`, label: dict.nav.solution },
      ],
    },
    {
      title: dict.footer.patients,
      links: [
        { href: `/${lang}/login#patients`, label: dict.common.patientPortal },
        { href: `/${lang}/login#patients`, label: dict.common.bookAppointment },
      ],
    },
    {
      title: dict.footer.company,
      links: [
        { href: `/${lang}#about`, label: dict.nav.about },
        { href: `/${lang}/design-system`, label: dict.footer.designSystem },
        { href: "mailto:info@leviosa.is", label: "info@leviosa.is" },
      ],
    },
  ];

  return (
    <footer className="on-dark bg-ink text-white">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.3fr_repeat(3,1fr)]">
        <div>
          <Logo inverse />
          <p className="mt-4 max-w-xs text-[0.9375rem] text-white/75">{dict.hero.title}</p>
        </div>
        {cols.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="text-sm font-semibold text-mint">{col.title}</h2>
            <ul className="mt-3 space-y-1">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="inline-flex min-h-10 items-center text-white/85 underline-offset-4 hover:text-white hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </Container>
      <Container className="flex flex-col gap-2 border-t border-white/15 py-6 text-sm text-white/70 sm:flex-row sm:justify-between">
        <p>© 2026 {dict.footer.rights}</p>
        <p>{dict.footer.note}</p>
      </Container>
    </footer>
  );
}
