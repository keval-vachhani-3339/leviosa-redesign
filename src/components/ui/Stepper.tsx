import { cx } from "./cx";

/** Progress through a multi-step form. Completed steps show a tick; the current step has aria-current. */
export function Stepper({ steps, current, label }: { steps: string[]; current: number; label: string }) {
  return (
    <ol aria-label={label} className="flex items-center gap-2 sm:gap-3">
      {steps.map((step, i) => {
        const state = i < current ? "done" : i === current ? "current" : "todo";
        return (
          <li key={step} aria-current={state === "current" ? "step" : undefined} className="flex flex-1 items-center gap-2 sm:gap-3">
            <span
              className={cx(
                "grid size-8 shrink-0 place-items-center rounded-full text-sm font-bold transition-colors duration-(--duration-base)",
                state === "done" && "bg-mint text-ink",
                state === "current" && "bg-brand text-white ring-4 ring-brand-soft",
                state === "todo" && "bg-paper text-muted ring-1 ring-line",
              )}
            >
              {state === "done" ? (
                <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 fill-none stroke-current stroke-[2.5]">
                  <path d="M3 8.5 6.5 12 13 4.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : (
                i + 1
              )}
            </span>
            <span className={cx("text-sm font-semibold", state === "todo" ? "text-muted" : "text-ink", state !== "current" && "max-sm:sr-only")}>
              {step}
              {state === "done" ? <span className="sr-only"> ✓</span> : null}
            </span>
            {i < steps.length - 1 ? (
              <span aria-hidden="true" className="h-0.5 flex-1 rounded bg-line">
                <span className={cx("block h-full rounded bg-brand transition-[width] duration-500 ease-(--ease-out-soft)", i < current ? "w-full" : "w-0")} />
              </span>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
