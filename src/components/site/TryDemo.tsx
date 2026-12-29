"use client";

import { AnimatePresence, LazyMotion, domAnimation, m } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Dict, Locale } from "@/lib/i18n";
import { fill } from "@/lib/i18n";
import { ButtonLink } from "@/components/ui/Button";
import { cx } from "@/components/ui/cx";
import { Tag } from "@/components/ui/Tag";

/**
 * "Try it yourself": a three-click walk through the product on the home page.
 * free → booked → checked in → finishing (short loading) → done (invoice + claim appear).
 * Everything is local state with fictional data; nothing is sent anywhere.
 * Keyboard: after each action focus moves to the next action, so Enter, Enter, Enter completes it.
 * Screen readers: each change is announced in a polite live region.
 */
type Stage = "free" | "booked" | "checked" | "finishing" | "done";

const NEW_TIME = "10:45";
const ease = [0.22, 1, 0.36, 1] as const;

export function TryDemo({ dict, lang }: { dict: Dict; lang: Locale }) {
  const t = dict.tryDemo;
  const [stage, setStage] = useState<Stage>("free");
  const [announce, setAnnounce] = useState("");
  const actionRef = useRef<HTMLButtonElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const interacted = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Move focus to whatever the next action is, but only after the person has started (never on page load).
  useEffect(() => {
    if (!interacted.current) return;
    if (stage === "done") doneRef.current?.focus();
    else if (stage !== "finishing") actionRef.current?.focus();
  }, [stage]);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const stepIndex = stage === "free" ? 0 : stage === "booked" ? 1 : stage === "done" ? 3 : 2;

  function act() {
    interacted.current = true;
    if (stage === "free") {
      setStage("booked");
      setAnnounce(fill(t.announceBooked, { name: t.newPatient, time: NEW_TIME }));
    } else if (stage === "booked") {
      setStage("checked");
      setAnnounce(fill(t.announceChecked, { name: t.newPatient }));
    } else if (stage === "checked") {
      setStage("finishing");
      setAnnounce(t.finishing);
      timer.current = setTimeout(() => {
        setStage("done");
        setAnnounce(t.announceDone);
      }, 900);
    }
  }

  function restart() {
    interacted.current = true;
    setStage("free");
    setAnnounce("");
  }

  const fixedRows = dict.mock.rows.slice(0, 3);
  const inv = dict.flowVisual.invoice;
  const status = stage === "booked" ? t.statusBooked : stage === "checked" || stage === "finishing" ? t.statusChecked : t.statusDone;

  return (
    <LazyMotion features={domAnimation} strict>
      <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-x-16 lg:gap-y-0">
        {/* Order: heading, product, steps. On mobile the calendar comes before the steps, so the first click is close. */}
        <div className="lg:col-start-1 lg:row-start-1">
          <h2 id="try-title" className="display display-play text-[clamp(2rem,3.6vw,3rem)] text-ink">
            {t.title}
          </h2>
          <p className="mt-3 max-w-[34rem] text-lg text-muted">{t.lead}</p>

        </div>

        {/* The product */}
        <div className="relative lg:col-start-2 lg:row-span-2 lg:row-start-1" role="group" aria-label={t.label}>
          <div className="mb-3 flex items-center justify-between gap-3">
            <Tag tone="notice">{dict.common.illustrative}</Tag>
            <span className="text-sm font-semibold text-brand">{fill(t.stepOf, { current: Math.min(stepIndex + 1, 3), total: 3 })}</span>
          </div>

          <div className="overflow-hidden rounded-card bg-white shadow-[0_30px_60px_-30px_rgb(55_10_158/0.45),0_0_0_1px_var(--color-line)]">
            <div className="flex items-center gap-2 border-b border-line bg-paper px-4 py-2.5">
              <span aria-hidden="true" className="flex gap-1.5">
                <span className="size-2.5 rounded-full bg-line" />
                <span className="size-2.5 rounded-full bg-line" />
                <span className="size-2.5 rounded-full bg-line" />
              </span>
              <span className="mx-auto rounded-pill bg-white px-3 py-0.5 text-xs text-muted ring-1 ring-line">stofan.leviosa.is</span>
            </div>

            <div className="p-4 sm:p-6">
              <div className="flex items-baseline justify-between">
                <p className="font-display text-xl font-semibold">{dict.mock.today}</p>
                <p className="text-sm text-muted">{dict.mock.practitioner}</p>
              </div>

              <ul className="mt-4 space-y-2">
                {fixedRows.map((row) => (
                  <li key={row.time} className="grid grid-cols-[3.5rem_1fr_auto] items-center gap-3 rounded-control border border-line p-3 opacity-60">
                    <span className="text-sm font-semibold tabular-nums text-brand">{row.time}</span>
                    <span className="min-w-0">
                      <span className="block truncate font-semibold">{row.name}</span>
                      <span className="block text-xs text-muted">{row.type}</span>
                    </span>
                    <span className="rounded-pill bg-mint-soft px-2.5 py-1 text-xs font-semibold text-mint-ink max-sm:hidden">{row.status}</span>
                  </li>
                ))}

                {/* The interactive row */}
                <li>
                  {stage === "free" ? (
                    <button
                      ref={actionRef}
                      type="button"
                      onClick={act}
                      className="group grid w-full grid-cols-[3.5rem_1fr_auto] items-center gap-3 rounded-control border-2 border-dashed border-brand/50 bg-brand-soft/40 p-3 text-left transition-colors hover:border-brand hover:bg-brand-soft"
                    >
                      <span className="text-sm font-semibold tabular-nums text-brand">{NEW_TIME}</span>
                      <span className="text-muted">{t.freeSlot}</span>
                      <span className="relative inline-flex items-center gap-1.5 rounded-pill bg-brand px-3.5 py-1.5 text-sm font-semibold text-white">
                        <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-pill bg-brand/40" />
                        <span className="relative">{t.bookHere}</span>
                      </span>
                    </button>
                  ) : (
                    <m.div
                      initial={{ opacity: 0, scale: 0.97, y: -6 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ duration: 0.35, ease }}
                      className={cx(
                        "grid grid-cols-[3.5rem_1fr] items-center gap-3 rounded-control border-2 p-3 transition-colors sm:grid-cols-[3.5rem_1fr_auto]",
                        stage === "done" ? "border-mint bg-mint-soft/50" : "border-brand bg-white",
                      )}
                    >
                      <span className="text-sm font-semibold tabular-nums text-brand">{NEW_TIME}</span>
                      <span className="min-w-0">
                        <span className="block font-semibold">{t.newPatient}</span>
                        <span className="flex items-center gap-2 text-xs text-muted">
                          {t.newType}
                          <AnimatePresence mode="wait" initial={false}>
                            <m.span
                              key={status}
                              initial={{ opacity: 0, y: 4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              transition={{ duration: 0.2 }}
                              className={cx(
                                "rounded-pill px-2 py-0.5 font-semibold",
                                stage === "booked" ? "bg-brand-soft text-brand" : stage === "done" ? "bg-mint text-ink" : "bg-sky-soft text-sky-ink",
                              )}
                            >
                              {status}
                            </m.span>
                          </AnimatePresence>
                        </span>
                      </span>
                      {stage === "booked" || stage === "checked" || stage === "finishing" ? (
                        <button
                          ref={actionRef}
                          type="button"
                          onClick={act}
                          aria-disabled={stage === "finishing" || undefined}
                          className="relative col-span-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-pill bg-brand px-4 text-sm font-semibold text-white hover:bg-brand-strong aria-disabled:cursor-progress aria-disabled:opacity-80 sm:col-span-1"
                        >
                          {stage !== "finishing" ? <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-pill bg-brand/30" /> : null}
                          {stage === "finishing" ? (
                            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 animate-spin fill-none stroke-current stroke-[2.5]">
                              <circle cx="12" cy="12" r="9" opacity="0.25" />
                              <path d="M21 12a9 9 0 0 0-9-9" strokeLinecap="round" />
                            </svg>
                          ) : null}
                          <span className="relative">{stage === "booked" ? t.checkIn : stage === "checked" ? t.finish : t.finishing}</span>
                        </button>
                      ) : null}
                    </m.div>
                  )}
                </li>
              </ul>

              {/* Invoice appears when the visit is finished */}
              <AnimatePresence>
                {stage === "done" ? (
                  <m.div
                    key="invoice"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.45, ease }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 rounded-control bg-paper p-4 ring-1 ring-line">
                      <p className="font-display text-lg font-semibold">{t.invoiceTitle}</p>
                      <dl className="mt-2 space-y-1.5 text-sm">
                        {[
                          [inv.line, "12.500 kr."],
                          [inv.patient, "4.200 kr."],
                          [inv.insurer, "8.300 kr."],
                        ].map(([k, v]) => (
                          <div key={k} className="flex justify-between gap-4">
                            <dt className="text-muted">{k}</dt>
                            <dd className="font-semibold tabular-nums">{v}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </m.div>
                ) : null}
              </AnimatePresence>
            </div>
          </div>

          <AnimatePresence>
            {stage === "done" ? (
              <m.p
                key="claim"
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, delay: 0.35, ease }}
                className="absolute -bottom-5 left-4 flex items-center gap-2 rounded-control bg-ink px-3.5 py-2.5 text-sm font-medium text-white shadow-lg sm:-left-6"
              >
                <span aria-hidden="true" className="grid size-5 place-items-center rounded-full bg-mint text-ink">
                  <svg viewBox="0 0 16 16" className="size-3 fill-none stroke-current stroke-[2.5]">
                    <path d="M3 8.5 6.5 12 13 4.5" />
                  </svg>
                </span>
                {t.claim}
              </m.p>
            ) : null}
          </AnimatePresence>

          <p aria-live="polite" className="sr-only">
            {announce}
          </p>
        </div>

        <div className="lg:col-start-1 lg:row-start-2">
          <ol className="space-y-3 lg:mt-8">
            {t.steps.map((s, i) => {
              const state = i < stepIndex ? "done" : i === stepIndex ? "current" : "todo";
              return (
                <li
                  key={s.title}
                  aria-current={state === "current" ? "step" : undefined}
                  className={cx(
                    "flex gap-4 rounded-card p-4 transition-colors duration-(--duration-base)",
                    state === "current" ? "bg-white ring-2 ring-brand" : "ring-1 ring-line",
                    state === "todo" && "opacity-70",
                  )}
                >
                  <span
                    className={cx(
                      "grid size-9 shrink-0 place-items-center rounded-full font-display font-semibold",
                      state === "done" && "bg-mint text-ink",
                      state === "current" && "bg-brand text-white",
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
                  <span>
                    <span className="block font-semibold">{s.title}</span>
                    {state === "current" ? <span className="mt-0.5 block text-[0.9375rem] text-muted">{s.hint}</span> : null}
                  </span>
                </li>
              );
            })}
          </ol>

          <AnimatePresence>
            {stage === "done" ? (
              <m.div
                key="done"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease }}
                className="mt-8"
              >
                <h3 ref={doneRef} tabIndex={-1} className="display text-2xl text-brand focus:shadow-none focus:outline-none">
                  {t.doneTitle}
                </h3>
                <p className="mt-2 max-w-[34rem] text-muted">{t.doneBody}</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <ButtonLink href={`/${lang}/demo`} size="lg">
                    {dict.common.bookDemo}
                  </ButtonLink>
                  <button type="button" onClick={restart} className="inline-flex min-h-13 items-center rounded-pill px-5 font-semibold text-brand hover:bg-brand-soft">
                    {t.restart}
                  </button>
                </div>
              </m.div>
            ) : null}
          </AnimatePresence>
        </div>

      </div>
    </LazyMotion>
  );
}
