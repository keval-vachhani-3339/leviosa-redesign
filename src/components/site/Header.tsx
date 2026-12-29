"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Dict, Locale } from "@/lib/i18n";
import { ButtonLink } from "@/components/ui/Button";
import { cx } from "@/components/ui/cx";
import { LangSwitch } from "./LangSwitch";
import { Logo } from "./Logo";

/**
 * Log in and patient booking sit in the header on every page and every screen size:
 * Support reports weekly emails from patients who can't find them.
 */
export function Header({ lang, dict }: { lang: Locale; dict: Dict }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const nav = [
    { href: `/${lang}#solution`, label: dict.nav.solution },
    { href: `/${lang}#workflow`, label: dict.nav.workflow },
    { href: `/${lang}#about`, label: dict.nav.about },
  ];
  const close = () => setOpen(false);

  return (
    <header
      className={cx(
        "sticky top-0 z-40 border-b bg-white/90 backdrop-blur-md transition-[border-color,box-shadow] duration-(--duration-base)",
        scrolled ? "border-line shadow-[0_6px_24px_-18px_rgb(23_11_59/0.5)]" : "border-transparent",
      )}
    >
      <div className="mx-auto flex h-18 w-full max-w-[76rem] items-center gap-4 px-5 sm:px-8">
        <Link href={`/${lang}`} aria-label="Leviosa" className="shrink-0" onClick={close}>
          <Logo />
        </Link>

        <nav aria-label={dict.common.menu} className="ml-6 hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="rounded-pill px-3 py-2 text-[0.9375rem] font-medium text-ink hover:bg-brand-soft hover:text-brand">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <Link
            href={`/${lang}/login#patients`}
            className="hidden min-h-11 items-center rounded-pill px-3 text-[0.9375rem] font-medium text-ink hover:bg-brand-soft hover:text-brand md:inline-flex"
          >
            {dict.nav.patients}
          </Link>
          <Link
            href={`/${lang}/login`}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-pill px-3 text-[0.9375rem] font-semibold text-brand hover:bg-brand-soft"
          >
            <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4 fill-none stroke-current stroke-[1.8]">
              <circle cx="10" cy="7" r="3.5" />
              <path d="M3.5 17c1-3.3 3.4-5 6.5-5s5.5 1.7 6.5 5" strokeLinecap="round" />
            </svg>
            {dict.common.login}
          </Link>
          <LangSwitch lang={lang} label={dict.common.otherLang} className="hidden sm:inline-flex" />
          <ButtonLink href={`/${lang}/demo`} className="ml-2 hidden sm:inline-flex">
            {dict.common.bookDemo}
          </ButtonLink>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="ml-1 inline-flex size-11 items-center justify-center rounded-pill text-ink hover:bg-brand-soft lg:hidden"
          >
            <span className="sr-only">{open ? dict.common.close : dict.common.menu}</span>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-2">
              {open ? <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" /> : <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />}
            </svg>
          </button>
        </div>
      </div>

      <div id="mobile-menu" hidden={!open} className="anim-fade border-t border-line bg-white lg:hidden">
        <nav aria-label={dict.common.menu} className="mx-auto max-w-[76rem] px-5 py-4 sm:px-8">
          <ul className="flex flex-col">
            {[...nav, { href: `/${lang}/login#patients`, label: dict.nav.patients }].map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={close} className="flex min-h-12 items-center border-b border-line text-lg font-medium">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <ButtonLink href={`/${lang}/demo`} onClick={close} className="flex-1">
              {dict.common.bookDemo}
            </ButtonLink>
            <LangSwitch lang={lang} label={dict.common.otherLang} />
          </div>
        </nav>
      </div>
    </header>
  );
}
