import Link from "next/link";
import type { Dict, Locale } from "@/lib/i18n";
import { fill } from "@/lib/i18n";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";

// Official Leviosa profiles, as linked from the leviosa.is footer.
const socials = [
  {
    network: "Facebook",
    href: "https://www.facebook.com/leviosaehr/",
    icon: "M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07Z",
  },
  {
    network: "LinkedIn",
    href: "https://www.linkedin.com/company/leviosa-ehr",
    icon: "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z",
  },
];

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
        { href: `/${lang}/about`, label: dict.nav.about },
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
          <h2 className="mt-6 text-sm font-semibold text-mint">{dict.footer.follow}</h2>
          <ul className="mt-2 flex gap-2">
            {socials.map((s) => (
              <li key={s.network}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={fill(dict.footer.social, { network: s.network })}
                  className="grid size-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-mint hover:text-ink"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-current">
                    <path d={s.icon} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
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
