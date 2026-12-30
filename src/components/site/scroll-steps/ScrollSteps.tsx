"use client";

import { AnimatePresence, LazyMotion, domAnimation, m, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { fill } from "@/lib/i18n";
import { Container } from "@/components/ui/Container";
import { cx } from "@/components/ui/cx";

export type ScrollStepsProps = {
  /** id of the h2, used by the surrounding section's aria-labelledby */
  headingId: string;
  title: string;
  lead?: string;
  steps: readonly { title: string; body: string }[];
  /** Illustration for step i (decorative: wrap it in aria-hidden). */
  renderVisual: (index: number) => ReactNode;
  /** "Step {current} of {total}" */
  stepOf: string;
  /** Small print under the visual, e.g. "Illustrative" */
  note: string;
};

// Scroll distance per step while the section is pinned. 70vh feels deliberate without dragging.
const VH_PER_STEP = 70;

// Panel tint cycles through the palette as steps change (hex, because Motion interpolates colours, not CSS variables).
const PANEL_TINTS = ["#eeeafd", "#e2f1ff", "#dcfaf2", "#fff3d6"];

/** True once the viewport is wide and tall enough for the pinned layout. */
function usePinnedLayout() {
  const [pinned, setPinned] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (min-height: 640px)");
    const update = () => setPinned(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return pinned;
}

/**
 * A section that pins while you scroll, one step at a time, then releases into the next section.
 * Used for "A day at the clinic" (home) and "Our story" (About).
 * Desktop: sticky stage, step index derived from scroll progress (Motion useScroll), visual cross-fades per step.
 * Mobile, short screens and reduced motion: a plain vertical list, each step fading in once as it enters view.
 * Only one layout renders at a time, so screen readers never hear the steps twice.
 */
export function ScrollSteps(props: ScrollStepsProps) {
  const pinnedLayout = usePinnedLayout();
  const reduce = useReducedMotion();
  return (
    <LazyMotion features={domAnimation} strict>
      {pinnedLayout && !reduce ? <Pinned {...props} /> : <Stacked {...props} animate={!reduce} />}
    </LazyMotion>
  );
}

function Heading({ headingId, title, lead }: Pick<ScrollStepsProps, "headingId" | "title" | "lead">) {
  return (
    <div className="max-w-2xl">
      <h2 id={headingId} className="display display-play text-[clamp(2rem,3.6vw,3rem)] text-ink">
        {title}
      </h2>
      {lead ? <p className="mt-3 text-lg text-muted">{lead}</p> : null}
    </div>
  );
}

function Pinned({ steps, renderVisual, stepOf, note, ...heading }: ScrollStepsProps) {
  const n = steps.length;
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(n - 1, Math.max(0, Math.floor(v * n))));
  });

  // Clicking a step scrolls to the middle of that step's scroll range.
  function goTo(i: number) {
    const el = track.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const range = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + range * ((i + 0.5) / n), behavior: "smooth" });
  }

  return (
    <div ref={track} className="relative" style={{ height: `${n * VH_PER_STEP + 100}vh` }}>
      <div className="sticky top-18 flex h-[calc(100dvh-4.5rem)] items-center overflow-hidden">
        <Container className="grid items-center gap-16 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <Heading {...heading} />
            <ol className="relative mt-10">
              {/* Rail: grey track with a violet fill that follows scroll progress */}
              <span aria-hidden="true" className="absolute top-5 bottom-5 left-[1.1875rem] w-0.5 rounded bg-line">
                <m.span className="block h-full w-full origin-top rounded bg-brand" style={{ scaleY: scrollYProgress }} />
              </span>
              {steps.map((step, i) => {
                const state = i < active ? "done" : i === active ? "current" : "todo";
                return (
                  <li key={step.title} className="relative">
                    <button
                      type="button"
                      onClick={() => goTo(i)}
                      aria-current={state === "current" ? "step" : undefined}
                      className="group flex w-full items-start gap-4 rounded-control py-1.5 text-left"
                    >
                      <span
                        className={cx(
                          "relative grid size-10 shrink-0 place-items-center rounded-full font-display text-lg font-semibold transition-[background-color,color,box-shadow] duration-(--duration-base)",
                          state === "current" && "bg-brand text-white ring-4 ring-brand-soft",
                          state === "done" && "bg-mint text-ink",
                          state === "todo" && "bg-white text-muted ring-2 ring-line group-hover:text-brand",
                        )}
                      >
                        {i + 1}
                      </span>
                      <span className="min-w-0 pt-2">
                        <span className={cx("block font-semibold leading-snug transition-colors", state === "todo" ? "text-muted" : "text-ink")}>
                          {step.title}
                        </span>
                        <AnimatePresence initial={false}>
                          {state === "current" ? (
                            <m.span
                              key="body"
                              className="block overflow-hidden text-[0.9375rem] text-muted"
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            >
                              <span className="block pt-1">{step.body}</span>
                            </m.span>
                          ) : null}
                        </AnimatePresence>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="relative">
            <m.div
              aria-hidden="true"
              className="absolute -inset-6 -z-10 rounded-[2.5rem]"
              initial={false}
              animate={{ backgroundColor: PANEL_TINTS[active % PANEL_TINTS.length] }}
              transition={{ duration: 0.5 }}
            />
            <p aria-live="polite" className="text-sm font-semibold text-brand">
              {fill(stepOf, { current: active + 1, total: n })}
            </p>
            <div className="relative mt-4 grid min-h-[22rem] items-center">
              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={active}
                  initial={{ opacity: 0, y: 32, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -24, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  {renderVisual(active)}
                </m.div>
              </AnimatePresence>
            </div>
            <p className="mt-6 text-xs text-muted">{note}</p>
          </div>
        </Container>
      </div>
    </div>
  );
}

function Stacked({ steps, renderVisual, note, animate, ...heading }: ScrollStepsProps & { animate: boolean }) {
  return (
    <Container className="py-16 sm:py-24">
      <Heading headingId={heading.headingId} title={heading.title} lead={heading.lead} />
      <ol className="mt-12 space-y-14">
        {steps.map((step, i) => (
          <m.li
            key={step.title}
            className="grid grid-cols-[minmax(0,1fr)] gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] sm:items-center sm:gap-10"
            initial={animate ? { opacity: 0, y: 28 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand font-display text-lg font-semibold text-white">{i + 1}</span>
              <div className="pt-1.5">
                <h3 className="font-semibold leading-snug">{step.title}</h3>
                <p className="mt-1 text-[0.9375rem] text-muted">{step.body}</p>
              </div>
            </div>
            {renderVisual(i)}
          </m.li>
        ))}
      </ol>
      <p className="mt-8 text-xs text-muted">{note}</p>
    </Container>
  );
}
