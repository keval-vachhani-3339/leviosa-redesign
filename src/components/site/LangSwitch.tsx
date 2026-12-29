"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";

/** Swaps the first path segment (is ⇄ en) and keeps the rest of the URL. */
export function LangSwitch({ lang, label, className }: { lang: Locale; label: string; className?: string }) {
  const pathname = usePathname() ?? `/${lang}`;
  const other: Locale = lang === "is" ? "en" : "is";
  const href = pathname.replace(/^\/(is|en)(?=\/|$)/, `/${other}`);
  return (
    <Link
      href={href}
      hrefLang={other}
      lang={other}
      className={`inline-flex min-h-11 items-center gap-1.5 rounded-pill px-3 text-[0.9375rem] font-semibold text-ink hover:bg-brand-soft hover:text-brand ${className ?? ""}`}
    >
      <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4 fill-none stroke-current stroke-[1.6]">
        <circle cx="10" cy="10" r="7.5" />
        <path d="M2.5 10h15M10 2.5c2.2 2.3 2.2 12.7 0 15M10 2.5c-2.2 2.3-2.2 12.7 0 15" />
      </svg>
      {label}
    </Link>
  );
}
