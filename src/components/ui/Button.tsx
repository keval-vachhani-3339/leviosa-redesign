import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cx } from "./cx";

type Variant = "primary" | "secondary" | "ghost" | "inverse";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-pill font-semibold whitespace-nowrap " +
  "transition-[background-color,color,box-shadow,transform] duration-(--duration-fast) ease-(--ease-out-soft) " +
  "active:translate-y-px disabled:cursor-not-allowed disabled:opacity-55 disabled:active:translate-y-0";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-white hover:bg-brand-strong shadow-[0_1px_0_0_var(--color-brand-strong)]",
  secondary: "bg-white text-brand ring-1 ring-inset ring-line hover:ring-brand hover:bg-brand-soft",
  ghost: "text-brand hover:bg-brand-soft",
  inverse: "bg-white text-brand hover:bg-mint hover:text-ink",
};

// Minimum 44px tall targets (WCAG 2.5.8 asks 24px; clinicians on touch kiosks need more).
const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 text-[0.9375rem]",
  lg: "min-h-13 px-7 text-base",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cx(base, variants[variant], sizes[size], className);
}

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode };

/** A real <button>. Use for actions (submit, next step). */
export function Button({ variant, size, className, ...rest }: Common & ComponentProps<"button">) {
  return <button className={buttonClasses(variant, size, className)} {...rest} />;
}

/** A link that looks like a button. Use for navigation (Book a demo). */
export function ButtonLink({
  variant,
  size,
  className,
  href,
  ...rest
}: Common & Omit<ComponentProps<typeof Link>, "className">) {
  return <Link href={href} className={buttonClasses(variant, size, className)} {...rest} />;
}
