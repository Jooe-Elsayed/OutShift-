/**
 * Generates the OUTSHIFT logo system into /public/brand and the app icons.
 * Run with:  node scripts/generate-brand.ts
 * (Node ≥ 22.18 strips TypeScript types natively.)
 */
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { svg } from "../lib/brand/marks.ts";
import { colors } from "../lib/brand/tokens.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public", "brand");

const files: Record<string, string> = {
  // Primary horizontal lock-up (cobalt symbol + carbon wordmark)
  "outshift-logo-primary.svg": svg.lockup({ symbol: colors.cobalt, wordmark: colors.carbon }),
  "outshift-logo-cobalt.svg": svg.lockup({ symbol: colors.cobalt, wordmark: colors.cobalt }),
  "outshift-logo-black.svg": svg.lockup({ symbol: colors.carbon, wordmark: colors.carbon }),
  "outshift-logo-white.svg": svg.lockup({ symbol: colors.white, wordmark: colors.white }),
  // Wordmark only
  "outshift-wordmark-cobalt.svg": svg.wordmark(colors.cobalt),
  "outshift-wordmark-black.svg": svg.wordmark(colors.carbon),
  "outshift-wordmark-white.svg": svg.wordmark(colors.white),
  // The Shift Mark
  "outshift-symbol.svg": svg.symbol(colors.cobalt),
  "outshift-symbol-cobalt.svg": svg.symbol(colors.cobalt),
  "outshift-symbol-black.svg": svg.symbol(colors.carbon),
  "outshift-symbol-white.svg": svg.symbol(colors.white),
  // Icons
  "favicon.svg": svg.tile(colors.cobalt, colors.ivory, 64, 12),
  "outshift-avatar.svg": svg.tile(colors.cobalt, colors.white, 1024, 0),
  "outshift-avatar-ivory.svg": svg.tile(colors.ivory, colors.cobalt, 1024, 0),
};

await mkdir(out, { recursive: true });
for (const [name, content] of Object.entries(files)) {
  await writeFile(join(out, name), `${content}\n`);
}

// App-router icon (favicon) — Next.js serves app/icon.svg automatically.
await writeFile(join(root, "app", "icon.svg"), `${files["favicon.svg"]}\n`);

// Raster versions for platforms that do not accept SVG (social avatars, Apple).
try {
  const { default: sharp } = await import("sharp");
  const raster = async (source: string, file: string, size: number) =>
    sharp(Buffer.from(source)).resize(size, size).png().toFile(file);
  await raster(files["outshift-avatar.svg"]!, join(out, "outshift-avatar.png"), 1024);
  await raster(files["outshift-avatar-ivory.svg"]!, join(out, "outshift-avatar-ivory.png"), 1024);
  await raster(svg.tile(colors.cobalt, colors.ivory, 180, 0), join(root, "app", "apple-icon.png"), 180);
  await raster(svg.tile(colors.cobalt, colors.ivory, 512, 96), join(out, "icon-512.png"), 512);
  await raster(svg.tile(colors.cobalt, colors.ivory, 192, 36), join(out, "icon-192.png"), 192);
  console.log("✓ PNG assets rendered");
} catch (error) {
  console.warn("! sharp unavailable — skipped PNG rendering", error);
}

console.log(`✓ ${Object.keys(files).length} SVG assets written to public/brand`);
