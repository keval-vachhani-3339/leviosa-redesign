import type { CSSProperties } from "react";
import type { Dict } from "@/lib/i18n";
import { cx } from "@/components/ui/cx";

type NameKey = keyof Dict["partners"]["names"];

/**
 * The partner files from leviosa.is are white-only SVGs. Drawing them as a CSS mask lets the page paint them in any
 * colour from the palette, so they stay readable on light backgrounds (the audit's problem 1.3: tiny white marks on
 * violet, alt text "Company 1–5").
 */
const groups: { key: keyof Dict["partners"]["groups"]; logos: { name: NameKey; file: string; ratio: number }[] }[] = [
  {
    key: "funding",
    logos: [
      { name: "startupReykjavik", file: "startup-reykjavik.svg", ratio: 92 / 42 },
      { name: "rannis", file: "rannis.svg", ratio: 41 / 33 },
      { name: "tdf", file: "technology-development-fund.svg", ratio: 53 / 42 },
    ],
  },
  {
    key: "healthcare",
    logos: [
      { name: "landspitali", file: "landspitali.svg", ratio: 61 / 42 },
      { name: "hsu", file: "hsu.svg", ratio: 117 / 69 },
    ],
  },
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

export function PartnerBand({ dict, className, headingLevel = 2 }: { dict: Dict; className?: string; headingLevel?: 2 | 3 }) {
  const t = dict.partners;
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <section aria-labelledby="partners-title" className={cx("border-y border-line bg-white", className)}>
      <div className="mx-auto grid w-full max-w-[76rem] gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[1fr_2.2fr] lg:items-center lg:gap-14">
        <div>
          <Heading id="partners-title" className="display text-2xl text-ink">
            {t.title}
          </Heading>
          <p className="mt-2 max-w-sm text-[0.9375rem] text-muted">{t.lead}</p>
        </div>

        <div className="grid gap-8 sm:grid-cols-[3fr_2fr] sm:gap-10">
          {groups.map((group) => (
            <div key={group.key}>
              <p className="text-sm font-semibold text-muted">{t.groups[group.key]}</p>
              <ul className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-5">
                {group.logos.map((logo) => (
                  <li key={logo.name}>
                    <span
                      role="img"
                      aria-label={t.names[logo.name]}
                      title={t.names[logo.name]}
                      className="block h-12 bg-ink sm:h-14"
                      style={maskStyle(logo.file, logo.ratio)}
                    />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
