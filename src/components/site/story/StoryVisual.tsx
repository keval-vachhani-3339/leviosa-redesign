import type { ReactNode } from "react";
import type { Dict } from "@/lib/i18n";
import { cx } from "@/components/ui/cx";
import { Frame, Line, Tick } from "@/components/site/workflow/StepVisual";

type V = Dict["aboutPage"]["storyVisual"];

/**
 * One illustration per story step, in the same drawn-in-code style as the workflow visuals:
 * 1 users first (tester feedback), 2 documentation first (the clinical record), 3 new modules, 4 what comes next.
 * All content is fictional and illustrative.
 */
export function StoryVisual({ index, v }: { index: number; v: V }) {
  const visuals: ReactNode[] = [
    <Feedback key="0" v={v.feedback} />,
    <RecordNote key="1" v={v.record} />,
    <Modules key="2" v={v.modules} />,
    <Roadmap key="3" v={v.roadmap} />,
  ];
  return <div aria-hidden="true">{visuals[index]}</div>;
}

const tones = ["bg-brand text-white", "bg-sky text-ink", "bg-mint text-ink", "bg-sun text-ink", "bg-brand-soft text-brand"];
const statusTones = ["bg-mint-soft text-mint-ink", "bg-sky-soft text-sky-ink", "bg-sun-soft text-sun-ink"];

function Feedback({ v }: { v: V["feedback"] }) {
  return (
    <Frame url="feedback.leviosa.is">
      <div className="flex items-center justify-between gap-3">
        <p className="font-display text-lg font-semibold">{v.title}</p>
        <span className="flex -space-x-2">
          {tones.map((t, i) => (
            <span key={t} className={cx("size-7 rounded-full ring-2 ring-white", t)} style={{ zIndex: tones.length - i }} />
          ))}
        </span>
      </div>
      <p className="mt-1 text-xs text-muted">{v.network}</p>
      <ul className="mt-4 space-y-2.5">
        {v.items.map((item, i) => (
          <li key={item.text} className="flex items-center gap-3 rounded-xl bg-paper p-3 ring-1 ring-line">
            <span className={cx("size-9 shrink-0 rounded-full", tones[i])} />
            <span className="min-w-0 flex-1">
              <span className="block text-[0.7rem] font-semibold text-muted">{item.role}</span>
              <span className="block truncate text-sm font-medium text-ink">“{item.text}”</span>
            </span>
            <span className={cx("shrink-0 rounded-pill px-2.5 py-1 text-[0.7rem] font-semibold", statusTones[i])}>{item.status}</span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

function RecordNote({ v }: { v: V["record"] }) {
  const widths = [
    ["92%", "76%", "60%"],
    ["84%", "68%"],
    ["88%", "54%"],
  ];
  return (
    <Frame>
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-full bg-brand-soft font-display font-semibold text-brand">A</span>
          <p className="font-display text-lg font-semibold">{v.patient}</p>
        </div>
        <span className="rounded-pill bg-sky-soft px-3 py-1 text-xs font-semibold text-sky-ink">{v.template}</span>
      </div>
      <div className="mt-4 space-y-4">
        {v.sections.map((section, i) => (
          <div key={section} className="border-l-2 border-brand-soft pl-3">
            <p className="text-xs font-semibold text-brand">{section}</p>
            <div className="mt-2 space-y-1.5">
              {widths[i].map((w, j) => (
                <span key={w} className="flex items-center">
                  <Line w={w} />
                  {/* Blinking caret at the end of the last line being written */}
                  {i === v.sections.length - 1 && j === widths[i].length - 1 ? (
                    <span className="ml-1 h-3.5 w-0.5 animate-pulse bg-brand motion-reduce:animate-none" />
                  ) : null}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-mint-ink">
        <Tick />
        {v.saved}
      </p>
    </Frame>
  );
}

// Simple 24px line icons for each module, in the same order as the copy.
const moduleIcons = [
  "M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5",
  "M4 6h16v14H4zM4 10h16M9 3v5M15 3v5",
  "M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6",
  "M5 12l4 4 10-10",
  "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1.5-4 4.5-6 8-6s6.5 2 8 6",
  "M7 3h10v18H7zM10 17h4M12 7v6M9 10h6",
];
const moduleTones = ["bg-brand text-white", "bg-sky-soft text-sky-ink", "bg-mint-soft text-mint-ink", "bg-sun-soft text-sun-ink", "bg-brand-soft text-brand", "bg-sky-soft text-sky-ink"];

function Modules({ v }: { v: V["modules"] }) {
  return (
    <Frame>
      <p className="font-display text-lg font-semibold">{v.title}</p>
      <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {v.items.map((item, i) => (
          <li key={item} className="relative rounded-xl bg-paper p-3 ring-1 ring-line">
            <span className={cx("grid size-10 place-items-center rounded-lg", moduleTones[i])}>
              <svg viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-[1.8]">
                <path d={moduleIcons[i]} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="mt-2 block text-sm font-semibold leading-tight text-ink">{item}</span>
            {/* The record came first; everything else arrived after the first release */}
            {i > 0 ? (
              <span className="absolute top-2 right-2 rounded-pill bg-mint px-2 py-0.5 text-[0.65rem] font-bold text-ink">{v.isNew}</span>
            ) : null}
          </li>
        ))}
      </ul>
    </Frame>
  );
}

function Roadmap({ v }: { v: V["roadmap"] }) {
  const last = v.steps.length - 1;
  return (
    <div className="rounded-card bg-white p-6 shadow-[0_30px_60px_-30px_rgb(55_10_158/0.4),0_0_0_1px_var(--color-line)] sm:p-8">
      <ol className="relative space-y-5">
        <span className="absolute top-4 bottom-4 left-[0.9375rem] w-0.5 bg-mint" />
        {v.steps.map((step, i) => (
          <li key={step} className="relative flex items-center gap-4">
            <span
              className={cx(
                "relative grid size-8 shrink-0 place-items-center rounded-full",
                i < last ? "bg-mint text-ink" : "bg-brand text-white ring-4 ring-brand-soft",
              )}
            >
              {i < last ? <Tick /> : <span className="size-2.5 animate-ping rounded-full bg-white motion-reduce:animate-none" />}
            </span>
            <span className={cx("font-semibold", i < last ? "text-ink" : "text-brand")}>{step}</span>
          </li>
        ))}
      </ol>
      {/* The road ahead: dashed, because it is not built yet */}
      <div className="mt-5 ml-[0.9375rem] border-l-2 border-dashed border-line pt-1 pl-7">
        <ul className="flex flex-wrap gap-2">
          {v.next.map((item, i) => (
            <li key={item} className={cx("rounded-pill px-3 py-1.5 text-xs font-semibold", statusTones[i % statusTones.length])}>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
