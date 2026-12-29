import type { ReactNode } from "react";
import { cx } from "./cx";

type Tone = "neutral" | "brand" | "success" | "notice";

const tones: Record<Tone, string> = {
  neutral: "bg-paper text-muted ring-line",
  brand: "bg-brand-soft text-brand ring-brand/20",
  success: "bg-success-soft text-success ring-success/20",
  notice: "bg-white text-ink ring-ink/30 border-dashed",
};

/** Small status or label. "notice" marks illustrative and placeholder content. */
export function Tag({ children, tone = "neutral", className }: { children: ReactNode; tone?: Tone; className?: string }) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 rounded-pill px-2.5 py-0.5 text-[0.8125rem] font-medium ring-1 ring-inset",
        tone === "notice" && "ring-0 border border-ink/40",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
