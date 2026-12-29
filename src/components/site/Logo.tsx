/** Wordmark recreated in code from the leviosa.is logo: violet word, mint mark. Replace with the official SVG. */
export function Logo({ inverse = false, className }: { inverse?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1 ${className ?? ""}`}>
      <svg aria-hidden="true" viewBox="0 0 20 24" className="h-6 w-5">
        <path d="M4 4v13h11" fill="none" stroke="var(--color-mint)" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className={`text-2xl font-extrabold tracking-[-0.03em] ${inverse ? "text-white" : "text-brand"}`}>Leviosa</span>
    </span>
  );
}
