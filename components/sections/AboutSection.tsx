import { about } from "@/config/content";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { RevealLines } from "@/components/animations/RevealLines";
import { SHIFT_MARK } from "@/lib/brand/marks";

export function AboutSection() {
  return (
    <section id="about" className="border-b border-carbon/12 bg-ivory section-y">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12">
        {/* Left: Editorial Copy */}
        <div className="space-y-8 lg:col-span-7">
          <SectionLabel number="05">Who We Are</SectionLabel>
          <h2 className="font-display text-[length:var(--text-h2)] font-semibold tracking-tight text-carbon">
            <RevealLines lines={about.headline} trigger="scroll" />
          </h2>

          <div className="max-w-xl space-y-5 text-base leading-relaxed text-graphite sm:text-lg" data-reveal>
            {about.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>

          <blockquote
            className="max-w-xl border-l-2 border-cobalt pl-6 font-display text-xl font-medium leading-snug text-carbon sm:text-2xl"
            data-reveal
          >
            {about.mission}
          </blockquote>

          <ul className="flex flex-wrap gap-2 pt-2" data-reveal>
            {about.disciplines.map((item) => (
              <li
                key={item}
                className="label-mono border border-carbon/15 bg-white px-3.5 py-2 text-carbon"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Original abstract brand composition */}
        <div className="flex items-center justify-center lg:col-span-5 lg:justify-end" data-reveal>
          <div className="relative aspect-[4/5] w-full max-w-[440px] border border-carbon/15 bg-white p-6 tech-grid">
            <span aria-hidden className="label-mono absolute left-5 top-5 text-graphite">
              OUTSHIFT — DISCIPLINES
            </span>
            <svg viewBox="0 0 360 440" className="h-full w-full" aria-hidden="true">
              <rect x="24" y="48" width="144" height="144" fill="#2447FF" />
              <rect x="192" y="48" width="144" height="144" fill="#DCE3FF" />
              <rect x="24" y="216" width="144" height="144" fill="#141414" />
              <rect x="192" y="216" width="144" height="144" fill="#F1F0EB" stroke="#141414" strokeOpacity="0.2" />

              {/* Displaced Shift Mark intersecting the quadrants */}
              <g transform="translate(86 116) scale(3.35)">
                <path d={SHIFT_MARK.upper} fill="#FFFFFF" />
                <path d={SHIFT_MARK.lower} fill="#2447FF" />
              </g>

              <line x1="24" y1="396" x2="336" y2="396" stroke="#141414" strokeOpacity="0.2" />
              <circle cx="336" cy="396" r="5" fill="#2447FF" />
            </svg>
            <span aria-hidden className="label-mono absolute bottom-5 left-5 text-cobalt">
              SHIFT BEYOND LIMITS.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
