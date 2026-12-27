import { process as processSteps } from "@/config/content";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { RevealLines } from "@/components/animations/RevealLines";

export function ApproachSection() {
  return (
    <section id="approach" className="border-b border-carbon/12 bg-ivory section-y">
      <div className="container-x">
        <div className="max-w-3xl space-y-5">
          <SectionLabel number="03">How We Work</SectionLabel>
          <h2 className="font-display text-[length:var(--text-h2)] font-semibold tracking-tight text-carbon">
            <RevealLines lines={["From complexity to clarity."]} trigger="scroll" />
          </h2>
        </div>

        {/* Scroll-driven progress track */}
        <div className="relative mt-16">
          <div aria-hidden className="hidden h-[2px] w-full bg-carbon/15 lg:block">
            <div data-process-progress className="h-full w-full origin-left bg-cobalt" />
          </div>

          <ol className="mt-0 grid gap-6 md:grid-cols-2 lg:mt-8 lg:grid-cols-4" data-reveal-stagger>
            {processSteps.map((step) => (
              <li
                key={step.number}
                data-reveal-item
                className="relative flex flex-col justify-between border border-carbon/15 bg-white p-7 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-medium text-cobalt">{step.number}</span>
                    <span aria-hidden className="size-2 border border-cobalt bg-ice" />
                  </div>
                  <h3 className="mt-8 font-display text-2xl font-semibold tracking-tight text-carbon sm:text-3xl">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-graphite sm:text-base">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
