import type { CSSProperties, ReactNode } from "react";
import { cx } from "@/components/ui/cx";

/**
 * Line drawings of clinic tools (stethoscope, syringe, capsule, thermometer, clipboard, plaster, pulse, cross)
 * that drift slowly behind content. Pure SVG strokes in currentColor: no images to download, sharp at any size.
 * Decorative only (aria-hidden), kept at low opacity and in the margins so text contrast is unaffected.
 */

type Icon = "stethoscope" | "syringe" | "capsule" | "thermometer" | "clipboard" | "plaster" | "pulse" | "cross";

const paths: Record<Icon, ReactNode> = {
  stethoscope: (
    <>
      <circle cx="13" cy="5" r="2" />
      <circle cx="31" cy="5" r="2" />
      <path d="M13 7v9a9 9 0 0 0 18 0V7" />
      <path d="M22 25v6a8 8 0 0 0 16 0v-5" />
      <circle cx="38" cy="22" r="4" />
      <circle cx="38" cy="22" r="1.2" />
    </>
  ),
  syringe: (
    <g transform="rotate(-40 24 24)">
      <rect x="11" y="19" width="21" height="10" rx="1.5" />
      <path d="M32 24h7M39 18v12M11 24H3M16 19v4M21 19v4M26 19v4" />
      <path d="M14 21h8v6h-8" opacity=".5" />
    </g>
  ),
  capsule: (
    <g transform="rotate(-35 24 24)">
      <rect x="7" y="17" width="34" height="14" rx="7" />
      <path d="M24 17v14" />
      <path d="M12 21.5a3 3 0 0 1 3-2" />
    </g>
  ),
  thermometer: (
    <g transform="rotate(25 24 24)">
      <path d="M21 9a3 3 0 0 1 6 0v21a6 6 0 1 1-6 0Z" />
      <path d="M24 16v16M27 13h3M27 18h3M27 23h3" />
    </g>
  ),
  clipboard: (
    <>
      <rect x="11" y="8" width="26" height="34" rx="3" />
      <rect x="18" y="5" width="12" height="6" rx="2" />
      <path d="M17 20h14M17 26h14M17 32h9" />
    </>
  ),
  plaster: (
    <g transform="rotate(40 24 24)">
      <rect x="5" y="17" width="38" height="14" rx="7" />
      <rect x="18" y="17" width="12" height="14" />
      <path d="M21.5 21.5h.01M26.5 21.5h.01M21.5 26.5h.01M26.5 26.5h.01" strokeWidth="2.4" />
    </g>
  ),
  pulse: <path d="M3 26h10l4-10 6 20 5-14 3 4h14" />,
  cross: <path d="M19 8h10v11h11v10H29v11H19V29H8V19h11Z" />,
};

export type Doodle = {
  icon: Icon;
  /** Position inside the parent (CSS values, e.g. "8%") */
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  size: number;
  rotate?: number;
  /** Tailwind text colour class with opacity, e.g. "text-brand/15" */
  tone: string;
  /** Hide below the sm breakpoint so small screens stay calm */
  desktopOnly?: boolean;
};

export function ClinicDoodles({ items, className }: { items: Doodle[]; className?: string }) {
  return (
    <div aria-hidden="true" className={cx("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}>
      {items.map((d, i) => (
        <svg
          key={i}
          viewBox="0 0 48 48"
          width={d.size}
          height={d.size}
          className={cx("anim-drift absolute fill-none stroke-current", d.tone, d.desktopOnly && "max-sm:hidden")}
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={
            {
              top: d.top,
              left: d.left,
              right: d.right,
              bottom: d.bottom,
              "--r": `${d.rotate ?? 0}deg`,
              "--d": `${9 + (i % 4) * 2}s`,
              "--delay": `${-i * 1.7}s`,
            } as CSSProperties
          }
        >
          {paths[d.icon]}
        </svg>
      ))}
    </div>
  );
}

/** Ready-made arrangements, so pages share one visual rhythm. */
export const doodleSets: Record<"hero" | "band" | "cta" | "page", Doodle[]> = {
  hero: [
    { icon: "stethoscope", top: "6%", left: "1.5%", size: 120, rotate: -12, tone: "text-brand/20", desktopOnly: true },
    { icon: "capsule", bottom: "3%", left: "46%", size: 64, rotate: 10, tone: "text-sun", desktopOnly: true },
    { icon: "syringe", top: "4%", right: "2%", size: 96, rotate: 0, tone: "text-sky", desktopOnly: true },
    { icon: "pulse", bottom: "4%", right: "6%", size: 140, tone: "text-mint-ink/40" },
    { icon: "cross", top: "52%", left: "47%", size: 36, rotate: 12, tone: "text-brand/25", desktopOnly: true },
    { icon: "thermometer", bottom: "6%", left: "3%", size: 70, rotate: -8, tone: "text-sky/70", desktopOnly: true },
    { icon: "plaster", top: "2%", right: "40%", size: 52, rotate: -20, tone: "text-sun/80", desktopOnly: true },
  ],
  band: [
    { icon: "stethoscope", top: "-10%", right: "28%", size: 120, rotate: 15, tone: "text-white/15", desktopOnly: true },
    { icon: "cross", bottom: "-12%", left: "48%", size: 70, rotate: -10, tone: "text-mint/40" },
    { icon: "pulse", top: "10%", right: "-2%", size: 160, tone: "text-white/15", desktopOnly: true },
  ],
  cta: [
    { icon: "clipboard", top: "12%", right: "30%", size: 72, rotate: 8, tone: "text-brand/20", desktopOnly: true },
    { icon: "syringe", top: "8%", right: "6%", size: 90, tone: "text-sky", desktopOnly: true },
    { icon: "capsule", bottom: "14%", right: "34%", size: 56, rotate: -10, tone: "text-sun", desktopOnly: true },
  ],
  page: [
    { icon: "stethoscope", top: "4%", right: "4%", size: 130, rotate: 10, tone: "text-brand/15", desktopOnly: true },
    { icon: "plaster", top: "30%", right: "30%", size: 54, rotate: -15, tone: "text-sun", desktopOnly: true },
    { icon: "thermometer", bottom: "8%", right: "6%", size: 80, rotate: 12, tone: "text-sky/70", desktopOnly: true },
    { icon: "pulse", bottom: "3%", left: "2%", size: 140, tone: "text-mint-ink/30" },
  ],
};
