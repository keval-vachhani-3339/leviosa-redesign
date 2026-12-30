import { LOGO_LETTERS, LOGO_MARK, LOGO_VIEWBOX } from "./logoPaths";

/** Official Leviosa wordmark (header-logo.svg) with the mint corner mark from leviosa.is. Letters use currentColor so the footer can show them in white. */
export function Logo({ inverse = false, className }: { inverse?: boolean; className?: string }) {
  return (
    <svg
      role="img"
      aria-label="Leviosa"
      viewBox={LOGO_VIEWBOX}
      fill="currentColor"
      className={`h-7 w-auto sm:h-[2.1rem] ${inverse ? "text-white" : "text-[#4e00dd]"} ${className ?? ""}`}
    >
      {LOGO_LETTERS.map((d) => (
        <path key={d.slice(0, 12)} d={d} />
      ))}
      <path fill="var(--color-mint)" d={LOGO_MARK} />
    </svg>
  );
}
