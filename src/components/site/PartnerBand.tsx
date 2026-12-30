import type { CSSProperties, ReactNode } from "react";
import type { Dict } from "@/lib/i18n";
import { cx } from "@/components/ui/cx";

type NameKey = keyof Dict["partners"]["short"];
type GroupKey = keyof Dict["partners"]["groups"];

/**
 * The partner files from leviosa.is are white-only SVGs. Drawing them as a CSS mask lets the page paint them in any
 * colour from the palette, so they stay readable on light backgrounds (the audit's problem 1.3: tiny white marks on
 * violet, alt text "Company 1–5").
 */
// `large`: logos whose wordmark is small inside the file are drawn taller, so all five read at a similar size.
const logos: { name: NameKey; group: GroupKey; file: string; ratio: number; large?: boolean }[] = [
  { name: "startupReykjavik", group: "funding", file: "startup-reykjavik.svg", ratio: 92 / 42 },
  { name: "rannis", group: "funding", file: "rannis.svg", ratio: 41 / 33 },
  { name: "tdf", group: "funding", file: "technology-development-fund.svg", ratio: 53 / 42, large: true },
  { name: "landspitali", group: "healthcare", file: "landspitali.svg", ratio: 61 / 42 },
  { name: "hsu", group: "healthcare", file: "hsu.svg", ratio: 117 / 69, large: true },
];

/**
 * Five cells tile without gaps at every width: 2 + 2 + 1 (wide) on phones, 3 + 2 on tablets, one row of 5 on desktop.
 * Empty grid slots would show the line colour behind the cells, so the spans fill every row.
 */
const cellSpan = [
  "sm:col-span-2",
  "sm:col-span-2",
  "sm:col-span-2",
  "sm:col-span-3",
  "max-sm:col-span-2 sm:col-span-3",
];

function maskStyle(file: string, ratio: number): CSSProperties {
  return {
    aspectRatio: ratio,
    maskImage: `url(/partners/${file})`,
    maskSize: "contain",
    maskRepeat: "no-repeat",
    maskPosition: "center",
  };
}

const factIcons: ReactNode[] = [
  // Founded in Iceland: a map pin
  <path key="pin" d="M10 17.5s5.5-4.6 5.5-9a5.5 5.5 0 0 0-11 0c0 4.4 5.5 9 5.5 9Zm0-7a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />,
  // Owned by healthcare professionals: people
  <path key="people" d="M7.5 9a2.75 2.75 0 1 0 0-5.5 2.75 2.75 0 0 0 0 5.5ZM2.5 16.5c.4-2.9 2.4-4.75 5-4.75s4.6 1.85 5 4.75M13 4a2.6 2.6 0 0 1 0 5M14.5 12c1.7.5 2.8 2.1 3 4.5" />,
  // Connected to Icelandic Health Insurance: a link
  <path key="link" d="M8.5 11.5a3.5 3.5 0 0 0 5 0l2.5-2.5a3.5 3.5 0 0 0-5-5l-.75.75M11.5 8.5a3.5 3.5 0 0 0-5 0L4 11a3.5 3.5 0 0 0 5 5l.75-.75" />,
];

export function PartnerBand({ dict, className, headingLevel = 2 }: { dict: Dict; className?: string; headingLevel?: 2 | 3 }) {
  const t = dict.partners;
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <section aria-labelledby="partners-title" className={cx("bg-paper", className)}>
      <div className="mx-auto w-full max-w-[72rem] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-xl text-center">
          <Heading id="partners-title" className="display text-[clamp(1.7rem,3vw,2.25rem)] text-ink text-balance">
            {t.title}
          </Heading>
          <p className="mt-3 text-muted">{t.lead}</p>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-card bg-line ring-1 ring-line sm:grid-cols-6 lg:grid-cols-5">
          {logos.map((logo, i) => (
            <li key={logo.name} className={cx("flex flex-col items-center gap-4 bg-white px-4 py-8 text-center lg:col-span-1", cellSpan[i])}>
              {/* Decorative: the caption below names the organisation */}
              <span aria-hidden="true" className="flex h-16 items-center">
                <span className={cx("block bg-ink", logo.large ? "h-15 sm:h-16" : "h-11 sm:h-12")} style={maskStyle(logo.file, logo.ratio)} />
              </span>
              <span className="text-sm leading-snug">
                <span className="block font-semibold text-ink">{t.short[logo.name]}</span>
                <span className="block text-muted">{t.groups[logo.group]}</span>
              </span>
            </li>
          ))}
        </ul>

        <ul className="mt-4 flex flex-col gap-3 rounded-card bg-white px-5 py-4 text-[0.9375rem] text-ink ring-1 ring-line sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-8">
          {t.facts.map((fact, i) => (
            <li key={fact} className="flex items-center gap-2.5">
              <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5 shrink-0 fill-none stroke-brand stroke-[1.6]" strokeLinecap="round" strokeLinejoin="round">
                {factIcons[i]}
              </svg>
              {fact}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
