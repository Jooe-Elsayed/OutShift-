/**
 * OUTSHIFT brand tokens — the single source of truth for colour values used
 * outside of CSS (Three.js materials, generated SVG assets, OG images).
 * CSS consumes the same values through `app/globals.css` (@theme).
 */
export const colors = {
  cobalt: "#2447FF",
  ivory: "#F1F0EB",
  carbon: "#141414",
  white: "#FFFFFF",
  ice: "#DCE3FF",
} as const;

export type BrandColor = keyof typeof colors;

export const brand = {
  name: "OUTSHIFT",
  tagline: "Shift Beyond Limits.",
  positioning: "AI & Automation Marketing Agency",
  coreMessage:
    "We help businesses grow smarter through artificial intelligence, intelligent automation, and performance-driven marketing.",
} as const;
