import type { ReactNode } from "react";
import { cx } from "./cx";

/** Page width and side padding. One place to change the grid. */
export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx("mx-auto w-full max-w-[76rem] px-5 sm:px-8", className)}>{children}</div>;
}

/** Vertical rhythm between page sections. */
export function Section({
  children,
  className,
  id,
  labelledBy,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cx("scroll-mt-24 py-16 sm:py-24", className)}>
      {children}
    </section>
  );
}
