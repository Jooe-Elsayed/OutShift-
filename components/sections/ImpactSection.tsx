import { impact } from "@/config/content";
import { RevealLines } from "@/components/animations/RevealLines";
import { ShiftMark } from "@/components/ui/Logo";

export function ImpactSection() {
  return (
    <section
      id="impact"
      data-theme="cobalt"
      className="relative overflow-hidden border-b border-cobalt-deep bg-cobalt text-white section-y tech-grid-light grain"
    >
      {/* Background architectural Shift Mark */}
      <ShiftMark
        className="pointer-events-none absolute -right-24 -top-16 size-[460px] text-white/10 sm:size-[580px]"
      />

      <div className="container-x relative z-10">
        <div className="max-w-4xl">
          <p className="label-mono mb-6 text-white/80" data-reveal>
            BUSINESS OUTCOMES
          </p>
          <h2 className="font-display text-[length:var(--text-display)] font-semibold uppercase leading-[0.88] tracking-[-0.05em] text-white">
            <RevealLines lines={impact.headline} trigger="scroll" />
          </h2>
        </div>

        <ul className="mt-16 grid gap-6 border-t border-white/25 pt-12 sm:grid-cols-2 lg:grid-cols-4" data-reveal-stagger>
          {impact.outcomes.map((outcome, index) => (
            <li key={outcome.title} data-reveal-item className="space-y-4 border-l border-white/25 pl-5">
              <span className="label-mono block text-ice">0{index + 1}</span>
              <h3 className="font-display text-2xl font-semibold leading-tight text-white">{outcome.title}</h3>
              <p className="text-sm leading-relaxed text-white/80">{outcome.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
