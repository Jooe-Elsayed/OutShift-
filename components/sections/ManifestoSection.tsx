import { manifesto } from "@/config/content";
import { RevealLines } from "@/components/animations/RevealLines";
import { SHIFT_MARK } from "@/lib/brand/marks";

export function ManifestoSection() {
  return (
    <section id="manifesto" className="relative overflow-hidden border-b border-carbon/12 bg-white section-y">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-8">
          <h2 className="font-display text-[length:var(--text-display)] font-semibold uppercase leading-[0.88] tracking-[-0.05em] text-carbon">
            <RevealLines lines={manifesto.headline} trigger="scroll" highlight={{ indexes: [2], className: "text-cobalt" }} />
          </h2>

          <div className="grid max-w-2xl gap-6 pt-4 sm:grid-cols-2" data-reveal>
            {manifesto.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-base leading-relaxed text-graphite sm:text-[1.0625rem]">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Minimal geometric visual — scrubbed Shift Mark */}
        <div className="flex items-center justify-center lg:col-span-4 lg:justify-end" aria-hidden="true">
          <div className="relative flex aspect-square w-full max-w-[300px] items-center justify-center border border-carbon/12 bg-ivory p-8 tech-grid">
            <svg viewBox="-12 -14 80 80" className="h-full w-full">
              <line x1="-12" y1="26" x2="68" y2="26" stroke="#141414" strokeOpacity="0.18" strokeDasharray="3 4" />
              <path data-manifesto-upper d={SHIFT_MARK.upper} fill="#2447FF" />
              <path data-manifesto-lower d={SHIFT_MARK.lower} fill="#141414" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
