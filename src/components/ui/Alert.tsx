import type { ReactNode } from "react";
import { cx } from "./cx";

type Tone = "danger" | "success" | "info";

const tones: Record<Tone, string> = {
  danger: "bg-danger-soft border-danger text-ink",
  success: "bg-success-soft border-success text-ink",
  info: "bg-brand-soft border-brand text-ink",
};

/** Inline message. role="alert" for errors so screen readers announce them at once. */
export function Alert({
  tone = "info",
  title,
  children,
  className,
}: {
  tone?: Tone;
  title: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      className={cx("rounded-control border-l-4 px-4 py-3", tones[tone], className)}
    >
      <p className="font-semibold">{title}</p>
      {children ? <div className="mt-1 text-[0.9375rem] text-ink/85">{children}</div> : null}
    </div>
  );
}
