/**
 * Questions and answers as native <details>: keyboard and screen-reader friendly with no JavaScript, and the answers
 * stay in the HTML, so search engines and AI assistants can read them. Pair with faqSchema() for structured data.
 */
export function FaqList({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line rounded-card bg-white ring-1 ring-line">
      {items.map((item) => (
        <details key={item.q} className="group px-6">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
            {item.q}
            <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5 shrink-0 fill-none stroke-brand stroke-2 transition-transform duration-(--duration-base) group-open:rotate-45">
              <path d="M10 4v12M4 10h12" strokeLinecap="round" />
            </svg>
          </summary>
          <p className="anim-fade pb-5 text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
