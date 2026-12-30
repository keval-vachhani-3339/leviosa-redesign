import { ImageResponse } from "next/og";
import { LOGO_LETTERS, LOGO_MARK, LOGO_VIEWBOX } from "@/components/site/logoPaths";
import { defaultLocale, getDict, hasLocale, locales } from "@/lib/i18n";

// Link preview for LinkedIn, Facebook, Slack and search results. Applies to every page under /[lang].
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Leviosa";

// One image per language, rendered at build time.
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function OpengraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const dict = getDict(hasLocale(lang) ? lang : defaultLocale);

  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: "72px 80px", background: "#4b12d9", color: "white" }}>
        <svg viewBox={LOGO_VIEWBOX} width={308} height={79} fill="white">
          {LOGO_LETTERS.map((d) => (
            <path key={d.slice(0, 12)} d={d} />
          ))}
          <path fill="#5ce6c4" d={LOGO_MARK} />
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 66, fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.02em", maxWidth: 1000 }}>{dict.hero.title}</div>
          <div style={{ marginTop: 28, fontSize: 30, lineHeight: 1.35, color: "rgba(255,255,255,0.85)", maxWidth: 960 }}>{dict.meta.description}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26, color: "#5ce6c4" }}>
          <div style={{ width: 56, height: 6, borderRadius: 3, background: "#5ce6c4" }} />
          leviosa.is
        </div>
      </div>
    ),
    size,
  );
}
