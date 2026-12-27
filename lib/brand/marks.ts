/**
 * The OUTSHIFT logo system, drawn on a strict geometric grid.
 *
 * THE SHIFT MARK — a solid circle sliced along its horizon. The upper half is
 * displaced forward (right), the lower half back (left), leaving a precise band
 * of negative space between them. One form, two states: before and after the shift.
 *
 * WORDMARK — custom monoline geometry on a 40-unit cap height with an 8-unit
 * stroke. Letters share the same arc radii as the Shift Mark so the symbol and
 * wordmark read as one family.
 */

/** Shift Mark — content box is exactly 56 × 52 units (origin top-left). */
export const SHIFT_MARK = {
  width: 56,
  height: 52,
  /** Upper half: centre (32, 24), r = 24 — displaced +4 forward. */
  upper: "M8 24A24 24 0 0 1 56 24Z",
  /** Lower half: centre (24, 28), r = 24 — displaced −4 back, 4-unit gap. */
  lower: "M0 28A24 24 0 0 0 48 28Z",
} as const;

/** Square, optically centred viewBox for the standalone symbol. */
export const SHIFT_MARK_VIEWBOX = "-4 -6 64 64";

/** Wordmark — 294 × 40 units, stroke 8, butt caps, miter joins. */
export const WORDMARK = {
  width: 294,
  height: 40,
  stroke: 8,
  /** The O is a ring (r 16 on the stroke centreline). */
  ring: { cx: 20, cy: 20, r: 16 },
  strokes: [
    "M52 0V24A12 12 0 0 0 76 24V0", // U
    "M88 4H120M104 4V40", // T
    "M160 4H140A8 8 0 0 0 140 20H148A8 8 0 0 1 148 36H128", // S
    "M172 0V40M196 0V40M172 20H196", // H
    "M212 0V40", // I
    "M228 40V4H254M228 20H250", // F
    "M262 4H294M278 4V40", // T
  ],
} as const;

/** Horizontal lock-up geometry: symbol scaled to cap height + 14 unit gap. */
export const LOCKUP = {
  symbolScale: WORDMARK.height / SHIFT_MARK.height,
  gap: 14,
  get symbolWidth() {
    return SHIFT_MARK.width * this.symbolScale;
  },
  get wordmarkX() {
    return Math.round((this.symbolWidth + this.gap) * 100) / 100;
  },
  get width() {
    return Math.ceil(this.wordmarkX + WORDMARK.width);
  },
  height: WORDMARK.height,
} as const;

type Fill = { symbol: string; wordmark: string };

function wordmarkGroup(color: string, x = 0) {
  const paths = WORDMARK.strokes.map((d) => `<path d="${d}"/>`).join("");
  return `<g transform="translate(${x} 0)" fill="none" stroke="${color}" stroke-width="${WORDMARK.stroke}" stroke-linecap="butt" stroke-linejoin="miter" stroke-miterlimit="10"><circle cx="${WORDMARK.ring.cx}" cy="${WORDMARK.ring.cy}" r="${WORDMARK.ring.r}"/>${paths}</g>`;
}

function markGroup(color: string, transform = "") {
  return `<g fill="${color}"${transform ? ` transform="${transform}"` : ""}><path d="${SHIFT_MARK.upper}"/><path d="${SHIFT_MARK.lower}"/></g>`;
}

/** Serialisers used by `scripts/generate-brand.ts` to write `/public/brand`. */
export const svg = {
  lockup(fill: Fill, title = "OUTSHIFT") {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${LOCKUP.width} ${LOCKUP.height}" role="img" aria-label="${title}"><title>${title}</title>${markGroup(fill.symbol, `scale(${LOCKUP.symbolScale.toFixed(5)})`)}${wordmarkGroup(fill.wordmark, LOCKUP.wordmarkX)}</svg>`;
  },
  wordmark(color: string) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WORDMARK.width} ${WORDMARK.height}" role="img" aria-label="OUTSHIFT"><title>OUTSHIFT</title>${wordmarkGroup(color)}</svg>`;
  },
  symbol(color: string) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${SHIFT_MARK_VIEWBOX}" role="img" aria-label="OUTSHIFT Shift Mark"><title>OUTSHIFT Shift Mark</title>${markGroup(color)}</svg>`;
  },
  /** Symbol on a solid tile — favicon / app icon / social avatar. */
  tile(background: string, color: string, size = 512, radius = 0) {
    const pad = size * 0.2;
    const inner = size - pad * 2;
    const scale = inner / SHIFT_MARK.width;
    const offsetY = (size - SHIFT_MARK.height * scale) / 2;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" role="img" aria-label="OUTSHIFT"><title>OUTSHIFT</title><rect width="${size}" height="${size}" rx="${radius}" fill="${background}"/>${markGroup(color, `translate(${pad} ${offsetY.toFixed(2)}) scale(${scale.toFixed(5)})`)}</svg>`;
  },
};
