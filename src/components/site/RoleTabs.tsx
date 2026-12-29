import type { Dict } from "@/lib/i18n";
import { Tabs } from "@/components/ui/Tabs";

/** Managers and reception first: Sales says they choose the system. */
export function RoleTabs({ dict, className }: { dict: Dict; className?: string }) {
  const items = dict.roles.tabs.map((tab) => ({
    id: tab.id,
    label: tab.label,
    content: (
      <div className="grid gap-8 rounded-card bg-white p-6 ring-1 ring-line sm:p-10 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
        <h3 className="display text-[clamp(1.6rem,2.6vw,2.2rem)] text-brand">{tab.heading}</h3>
        <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {tab.points.map((point) => (
            <li key={point} className="flex gap-3">
              <span aria-hidden="true" className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-mint text-ink">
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
