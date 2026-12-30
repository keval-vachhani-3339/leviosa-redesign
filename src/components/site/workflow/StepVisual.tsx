import type { ReactNode } from "react";
import type { Dict } from "@/lib/i18n";

/**
 * One illustration per workflow step, drawn as a small piece of product UI in HTML/CSS.
 * Chosen over photos: the founder asked for the product, not stock imagery; they weigh a few hundred bytes,
 * stay sharp on any screen, and translate with the page. All content is fictional.
 */
export function StepVisual({ index, dict }: { index: number; dict: Dict }) {
  const v = dict.flowVisual;
  const visuals: ReactNode[] = [
    <Booking key="0" v={v.booking} />,
    <Questionnaire key="1" v={v.questionnaire} />,
    <CheckIn key="2" v={v.checkin} />,
    <Record key="3" v={v.record} />,
    <Orders key="4" v={v.orders} />,
    <Invoice key="5" v={v.invoice} />,
    <FollowUp key="6" v={v.followup} />,
  ];
  return <div aria-hidden="true">{visuals[index]}</div>;
}

export const Tick = () => (
  <svg viewBox="0 0 16 16" className="size-3.5 fill-none stroke-current stroke-[2.5]">
    <path d="M3 8.5 6.5 12 13 4.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Line = ({ w }: { w: string }) => <span className="block h-2.5 rounded-pill bg-line" style={{ width: w }} />;

export function Frame({ children, url = "stofan.leviosa.is" }: { children: ReactNode; url?: string }) {
  return (
    <div className="overflow-hidden rounded-card bg-white shadow-[0_30px_60px_-30px_rgb(55_10_158/0.4),0_0_0_1px_var(--color-line)]">
      <div className="flex items-center gap-2 border-b border-line bg-paper px-4 py-2">
        <span className="flex gap-1.5">
          <span className="size-2 rounded-full bg-line" />
          <span className="size-2 rounded-full bg-line" />
          <span className="size-2 rounded-full bg-line" />
        </span>
        <span className="mx-auto rounded-pill bg-white px-3 py-0.5 text-[0.7rem] text-muted ring-1 ring-line">{url}</span>
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

function Booking({ v }: { v: Dict["flowVisual"]["booking"] }) {
  return (
    <Frame>
      <p className="font-display text-lg font-semibold">{v.week}</p>
      <div className="mt-3 grid grid-cols-5 gap-1.5 text-center text-xs text-muted">
        {v.days.map((d, i) => (
          <span key={i}>{d}</span>
        ))}
        {Array.from({ length: 20 }, (_, i) => (
          <span
            key={i}
            className={
              i === 6
                ? "h-9 rounded-md bg-brand"
                : [2, 9, 13, 17].includes(i)
                  ? "h-9 rounded-md bg-brand-soft"
                  : "h-9 rounded-md border border-dashed border-line"
            }
          />
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
        <span className="inline-flex items-center gap-1.5 rounded-pill bg-brand px-3 py-1.5 text-white">
          <Tick />
          {v.slot}
        </span>
        <span className="rounded-pill border border-dashed border-line px-3 py-1.5 text-muted">{v.free}</span>
      </div>
    </Frame>
  );
}

function Questionnaire({ v }: { v: Dict["flowVisual"]["questionnaire"] }) {
  return (
    <div className="mx-auto w-64 rounded-[2rem] bg-ink p-2.5 shadow-[0_30px_60px_-30px_rgb(23_11_59/0.6)]">
      <div className="rounded-[1.5rem] bg-white p-5">
        <p className="text-sm font-bold">{v.title}</p>
        <span className="mt-2 block h-1.5 rounded-pill bg-line">
          <span className="block h-full w-2/3 rounded-pill bg-mint" />
        </span>
        {[v.q1, v.q2, v.q3].map((q, i) => (
          <div key={q} className="mt-4">
            <p className="text-xs font-semibold">{q}</p>
            <div className={`mt-1.5 rounded-md border px-2.5 py-2 ${i < 2 ? "border-brand/40" : "border-line"}`}>
              {i < 2 ? <Line w={i === 0 ? "80%" : "55%"} /> : <span className="block h-2.5" />}
            </div>
          </div>
        ))}
        <span className="mt-5 block rounded-pill bg-brand py-2 text-center text-xs font-bold text-white">{v.send}</span>
      </div>
    </div>
  );
}

function CheckIn({ v }: { v: Dict["flowVisual"]["checkin"] }) {
  return (
    <div className="mx-auto max-w-sm">
      <div className="rounded-card bg-ink p-3 shadow-[0_30px_60px_-30px_rgb(23_11_59/0.6)]">
        <div className="grid place-items-center gap-4 rounded-[0.9rem] bg-brand px-6 py-10 text-center text-white">
          <p className="font-display text-3xl">{v.welcome}</p>
          <span className="rounded-pill bg-white px-6 py-3 text-sm font-bold text-brand">{v.action}</span>
          <p className="text-xs text-white/80">{v.id}</p>
        </div>
      </div>
      <div className="mx-auto h-10 w-4 bg-line" />
      <div className="mx-auto h-2 w-28 rounded-pill bg-line" />
    </div>
  );
}

function Record({ v }: { v: Dict["flowVisual"]["record"] }) {
  return (
    <Frame>
      <span className="inline-flex rounded-pill bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">{v.template}</span>
      <div className="mt-4 grid gap-4 sm:grid-cols-[1fr_1.4fr]">
        <div className="rounded-control bg-mint-soft p-3">
          <p className="text-xs font-semibold text-mint-ink">{v.answers}</p>
          <div className="mt-2 space-y-1.5">
            <Line w="90%" />
            <Line w="70%" />
            <Line w="80%" />
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold">{v.note}</p>
          <div className="mt-2 space-y-1.5">
            <Line w="100%" />
            <Line w="92%" />
            <Line w="96%" />
            <Line w="60%" />
          </div>
          <span className="mt-2 inline-block h-4 w-0.5 animate-pulse bg-brand" />
        </div>
      </div>
    </Frame>
  );
}

function Orders({ v }: { v: Dict["flowVisual"]["orders"] }) {
  return (
    <Frame>
      <ul className="space-y-2.5">
        {v.map((o) => (
          <li key={o.title} className="flex items-center gap-3 rounded-control border border-line p-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-soft text-brand">
              <svg viewBox="0 0 20 20" className="size-4 fill-none stroke-current stroke-[1.8]">
                <rect x="4" y="3" width="12" height="14" rx="2" />
                <path d="M7 7h6M7 10h6M7 13h3" strokeLinecap="round" />
              </svg>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold">{o.title}</span>
              <span className="block text-xs text-muted">{o.state}</span>
            </span>
            <span className="grid size-6 place-items-center rounded-full bg-mint text-ink">
              <Tick />
            </span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

function Invoice({ v }: { v: Dict["flowVisual"]["invoice"] }) {
  return (
    <Frame>
      <p className="font-display text-lg font-semibold">{v.title}</p>
      <dl className="mt-3 space-y-2 text-sm">
        {[
          [v.line, "12.500 kr."],
          [v.patient, "4.200 kr."],
          [v.insurer, "8.300 kr."],
        ].map(([k, val]) => (
          <div key={k} className="flex justify-between border-b border-dashed border-line pb-2">
            <dt className="text-muted">{k}</dt>
            <dd className="font-semibold tabular-nums">{val}</dd>
          </div>
        ))}
      </dl>
      <span className="mt-4 inline-flex items-center gap-2 rounded-pill bg-ink px-3.5 py-2 text-xs font-semibold text-white">
        <span className="grid size-4 place-items-center rounded-full bg-mint text-ink">
          <Tick />
        </span>
        {v.sent}
      </span>
    </Frame>
  );
}

function FollowUp({ v }: { v: Dict["flowVisual"]["followup"] }) {
  return (
    <div className="mx-auto w-64 rounded-[2rem] bg-ink p-2.5 shadow-[0_30px_60px_-30px_rgb(23_11_59/0.6)]">
      <div className="space-y-3 rounded-[1.5rem] bg-paper p-5">
        <p className="text-center text-xs font-semibold text-muted">{v.from}</p>
        <p className="rounded-2xl rounded-bl-sm bg-white p-3 text-sm shadow-sm ring-1 ring-line">{v.sms}</p>
        <p className="rounded-2xl rounded-bl-sm bg-brand-soft p-3 text-sm font-medium text-brand">{v.later}</p>
      </div>
    </div>
  );
}
