import { ImageResponse } from "next/og";
import { colors, brand } from "@/lib/brand/tokens";
import { SHIFT_MARK } from "@/lib/brand/marks";

export const dynamic = "force-static";
export const alt = `${brand.name} — ${brand.positioning}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: colors.ivory,
          color: colors.carbon,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <svg width="56" height="52" viewBox="0 0 56 52">
              <path d={SHIFT_MARK.upper} fill={colors.cobalt} />
              <path d={SHIFT_MARK.lower} fill={colors.cobalt} />
            </svg>
            <span style={{ fontSize: "34px", fontWeight: 700, letterSpacing: "0.04em" }}>{brand.name}</span>
          </div>
          <span style={{ fontSize: "18px", letterSpacing: "0.14em", color: colors.cobalt }}>
            AI · AUTOMATION · MARKETING
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: "74px", fontWeight: 700, lineHeight: 0.96, letterSpacing: "-0.04em" }}>
            <span>THE FUTURE DOESN&apos;T WAIT.</span>
            <span style={{ color: colors.cobalt }}>NEITHER SHOULD YOU.</span>
          </div>
          <div style={{ fontSize: "26px", color: "#4A4A46", maxWidth: "880px" }}>{brand.coreMessage}</div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid rgba(20,20,20,0.16)", paddingTop: "24px", fontSize: "20px" }}>
          <span style={{ fontWeight: 600 }}>{brand.tagline}</span>
          <span style={{ color: colors.cobalt }}>{brand.positioning}</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
