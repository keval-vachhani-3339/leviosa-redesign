import { ImageResponse } from "next/og";
import { LOGO_L, LOGO_MARK } from "@/components/site/logoPaths";

// Home-screen icon for iOS, and the raster logo used in the Organization structured data.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", height: "100%", background: "#4b12d9" }}>
        <svg viewBox="-12.95 4.35 36 36" width={180} height={180}>
          <path d={LOGO_L} fill="#ffffff" />
          <path d={LOGO_MARK} fill="#5ce6c4" />
        </svg>
      </div>
    ),
    size,
  );
}
