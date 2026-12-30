import Image from "next/image";
import type { Dict, Locale } from "@/lib/i18n";
import { fill } from "@/lib/i18n";
import type { PressItem } from "@/content/press";
import { cx } from "@/components/ui/cx";

const tones = ["bg-brand-soft text-brand", "bg-mint-soft text-mint-ink", "bg-sky-soft text-sky-ink", "bg-sun-soft text-sun-ink"];

function initials(publisher: string) {
  const words = publisher.split(/[\s-]+/).filter(Boolean);
  return words.length > 1 ? `${words[0][0]}${words[1][0]}` : publisher.slice(0, 2);
}

/**
 * Press cards linking to the original articles. Headlines and excerpts carry their own `lang`, so screen readers
 * pronounce Icelandic text correctly on the English page (and the other way round).
 */
export function PressList({
  items,
  dict,
  lang,
  className,
  columns = 4,
  showImages = false,
}: {
  items: readonly PressItem[];
  dict: Dict;
  lang: Locale;
  className?: string;
  columns?: 3 | 4;
  /** Show each article's photo on top of its card (Home preview). */
  showImages?: boolean;
}) {
  const t = dict.aboutPage.press;
  return (
    <ul className={cx("grid gap-5 sm:grid-cols-2", columns === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4", className)}>
      {items.map((item, i) => {
        const action = item.kind === "video" ? t.watch : t.read;
        return (
          <li
            key={item.url}
            className="group relative flex flex-col overflow-hidden rounded-card bg-white p-6 ring-1 ring-line transition-shadow duration-(--duration-base) focus-within:ring-2 focus-within:ring-brand hover:shadow-[0_20px_40px_-28px_rgb(55_10_158/0.45)]"
          >
            {showImages && item.image ? (
              // Decorative: the headline and the link name say what the article is
              <div className="-mx-6 -mt-6 mb-6 aspect-[16/9] overflow-hidden bg-paper">
                <Image
                  src={item.image.src}
                  alt=""
                  width={item.image.width}
                  height={item.image.height}
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                  className="size-full object-cover transition-transform duration-(--duration-base) ease-(--ease-out-soft) group-hover:scale-[1.03]"
                />
              </div>
            ) : null}
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className={cx("grid size-10 shrink-0 place-items-center rounded-xl font-display text-sm font-semibold", tones[i % tones.length])}>
                {initials(item.publisher)}
              </span>
              <span className="min-w-0">
                <span className="block truncate font-semibold text-ink">{item.publisher}</span>
                <span className="block text-xs text-muted">
                  {t.kinds[item.kind]}
                  {item.year ? `, ${item.year}` : ""}
                  {item.lang !== lang ? `, ${t.otherLang[item.lang]}` : ""}
                </span>
              </span>
            </div>
            <h3 lang={item.titleLang ?? item.lang} className="display mt-5 text-lg leading-snug text-ink">
              {item.title}
            </h3>
            {/* The wrapper stretches; the paragraph keeps its own height so line-clamp hides the overflow cleanly */}
            <div className="mt-3 flex-1">
              <p lang={item.lang} className="line-clamp-4 text-[0.9375rem] leading-relaxed text-muted">
                {item.excerpt}
              </p>
            </div>
            {/* The link covers the whole card (::after), with one clear accessible name */}
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={fill(t.linkLabel, { action, title: item.title, publisher: item.publisher })}
              className="mt-5 inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-brand after:absolute after:inset-0 after:rounded-card focus-visible:outline-none"
            >
              {action}
              <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4 fill-none stroke-current stroke-2 transition-transform duration-(--duration-base) group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <path d="M7 13 13 7M8 7h5v5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
