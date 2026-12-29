import type { Dict } from "@/lib/i18n";
import { Tag } from "@/components/ui/Tag";

/**
 * The hero shows the product, not stock photos (founder input). Built in HTML/CSS rather than a video:
 * a few KB instead of megabytes on slow clinic networks, crisp at any size, translatable, and readable
 * by screen readers. All names and numbers are fictional and labelled as such.
 * Animation: rows slide in, statuses turn mint, then the invoice and claim appear. One sequence, once.
 */
export function ProductMock({ dict }: { dict: Dict }) {
  const m = dict.mock;
  return (
    <figure className="relative" aria-label={`${m.label}. ${dict.common.illustrative}`}>
      {/* Mint brand shape behind the window: the logo mark, enlarged */}
      <svg aria-hidden="true" viewBox="0 0 200 200" className="absolute -bottom-14 -left-12 -z-10 w-56 sm:w-72">
        <path d="M40 30v110h120" fill="none" stroke="var(--color-mint)" strokeWidth="36" strokeLinecap="round" strokeLinejoin="round" pathLength={1} className="anim-draw" />
      </svg>

      <div className="overflow-hidden rounded-card bg-white shadow-[0_30px_60px_-30px_rgb(55_10_158/0.45),0_0_0_1px_var(--color-line)]">
        <div className="flex items-center gap-2 border-b border-line bg-paper px-4 py-2.5">
          <span aria-hidden="true" className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-line" />
            <span className="size-2.5 rounded-full bg-line" />
            <span className="size-2.5 rounded-full bg-line" />
          </span>
          <span className="mx-auto rounded-pill bg-white px-3 py-0.5 text-xs text-muted ring-1 ring-line">stofan.leviosa.is</span>
        </div>

        <div className="p-4 sm:p-5">
          <div className="flex items-baseline justify-between">
            <p className="font-display text-xl font-semibold text-ink">{m.today}</p>
            <p className="text-sm text-muted">{m.practitioner}</p>
          </div>

          <ul className="mt-4 space-y-2">
            {m.rows.map((row, i) => (
              <li
                key={row.time}
                className="anim-row grid grid-cols-[3.25rem_1fr] items-center gap-3 rounded-control border border-line bg-white p-2.5 sm:grid-cols-[3.5rem_1fr_auto]"
                style={{ animationDelay: `${500 + i * 140}ms` }}
              >
                <span className="text-sm font-semibold tabular-nums text-brand">{row.time}</span>
                <span className="min-w-0">
                  <span className="block truncate text-[0.9375rem] font-semibold">{row.name}</span>
                  <span className="block text-xs text-muted">{row.type}</span>
                </span>
                <span
                  className="anim-chip col-start-2 justify-self-start rounded-pill px-2.5 py-1 text-xs font-semibold sm:col-start-auto"
                  style={{ animationDelay: `${1300 + i * 220}ms` }}
                >
                  {row.status}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="absolute -bottom-6 -left-3 flex flex-col gap-2 sm:-left-10">
        <p className="anim-toast flex items-center gap-2 rounded-control bg-ink px-3.5 py-2.5 text-sm font-medium text-white shadow-lg" style={{ animationDelay: "2400ms" }}>
          <span aria-hidden="true" className="grid size-5 place-items-center rounded-full bg-mint text-ink">
            <svg viewBox="0 0 16 16" className="size-3 fill-none stroke-current stroke-[2.5]"><path d="M3 8.5 6.5 12 13 4.5" /></svg>
          </span>
          {m.claim}
        </p>
      </div>

      <figcaption className="mt-10 flex justify-end">
        <Tag tone="notice">{dict.common.illustrative}</Tag>
      </figcaption>
    </figure>
  );
}
