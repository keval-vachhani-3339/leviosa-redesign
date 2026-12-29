import type { ReactNode } from "react";
import type { Dict } from "@/lib/i18n";
import { Tabs } from "@/components/ui/Tabs";

// One colour per audience (extended palette). Fills carry ink or white text at AA contrast.
const roleTone: Record<string, { chip: string; tick: string; heading: string }> = {
  managers: { chip: "bg-brand-soft text-brand", tick: "bg-brand text-white", heading: "text-brand" },
  reception: { chip: "bg-sky-soft text-sky-ink", tick: "bg-sky text-ink", heading: "text-sky-ink" },
  clinicians: { chip: "bg-mint-soft text-mint-ink", tick: "bg-mint text-ink", heading: "text-mint-ink" },
  patients: { chip: "bg-sun-soft text-sun-ink", tick: "bg-sun text-ink", heading: "text-sun-ink" },
};

const roleIcon: Record<string, ReactNode> = {
  managers: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  reception: (
    <>
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </>
  ),
  clinicians: (
    <>
      <path d="M6 3v5a5 5 0 0 0 10 0V3" />
      <path d="M11 13v3a4 4 0 0 0 8 0v-2" />
      <circle cx="19" cy="12" r="2" />
    </>
  ),
  patients: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 20c1.2-3.8 4-5.8 7.5-5.8s6.3 2 7.5 5.8" />
    </>
  ),
};

/** Managers and reception first: Sales says they choose the system. */
export function RoleTabs({ dict, className }: { dict: Dict; className?: string }) {
  const items = dict.roles.tabs.map((tab) => ({
    id: tab.id,
    label: tab.label,
    content: (
      <div className="grid gap-8 rounded-card bg-white p-6 ring-1 ring-line sm:p-10 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
        <div>
          <span aria-hidden="true" className={`grid size-14 place-items-center rounded-2xl ${roleTone[tab.id].chip}`}>
            <svg viewBox="0 0 24 24" className="size-7 fill-none stroke-current stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round]">
              {roleIcon[tab.id]}
            </svg>
          </span>
          <h3 className={`display mt-5 text-[clamp(1.6rem,2.6vw,2.2rem)] ${roleTone[tab.id].heading}`}>{tab.heading}</h3>
        </div>
        <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {tab.points.map((point) => (
            <li key={point} className="flex gap-3">
              <span aria-hidden="true" className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full ${roleTone[tab.id].tick}`}>
                <svg viewBox="0 0 16 16" className="size-3.5 fill-none stroke-current stroke-[2.5]">
                  <path d="M3 8.5 6.5 12 13 4.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="leading-snug">{point}</span>
            </li>
          ))}
        </ul>
      </div>
    ),
  }));
  return <Tabs items={items} label={dict.roles.title} className={className} />;
}
