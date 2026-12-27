"use client";

import { services } from "@/config/content";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ArrowGlyph } from "@/components/ui/Button";
import { RevealLines } from "@/components/animations/RevealLines";
import { useConsultation } from "@/components/layout/ConsultationContext";
import type { Service, ServiceVariant } from "@/types";
import { cn } from "@/lib/utils";

const cardStyles: Record<ServiceVariant, { wrapper: string; number: string; muted: string; divider: string; cta: string; span: string }> = {
  cobalt: {
    wrapper: "bg-cobalt text-white border-cobalt",
    number: "text-white/75",
    muted: "text-white/85",
    divider: "border-white/20",
    cta: "text-white hover:text-ice",
    span: "md:col-span-7",
  },
  outline: {
    wrapper: "bg-ivory text-carbon border-carbon/20 hover:border-cobalt",
    number: "text-cobalt",
    muted: "text-graphite",
    divider: "border-carbon/12",
    cta: "text-carbon hover:text-cobalt",
    span: "md:col-span-5",
  },
  carbon: {
    wrapper: "bg-carbon text-ivory border-carbon",
    number: "text-ice",
    muted: "text-ivory/75",
    divider: "border-white/15",
    cta: "text-white hover:text-ice",
    span: "md:col-span-5",
  },
  ice: {
    wrapper: "bg-ice text-carbon border-cobalt/20 hover:border-cobalt",
    number: "text-cobalt",
    muted: "text-carbon/80",
    divider: "border-cobalt/15",
    cta: "text-cobalt hover:text-carbon",
    span: "md:col-span-7",
  },
  white: {
    wrapper: "bg-white text-carbon border-carbon/15 hover:border-cobalt",
    number: "text-cobalt",
    muted: "text-graphite",
    divider: "border-carbon/12",
    cta: "text-carbon hover:text-cobalt",
    span: "md:col-span-6",
  },
  wide: {
    wrapper: "bg-ivory-deep text-carbon border-carbon/20 hover:border-cobalt tech-grid",
    number: "text-cobalt",
    muted: "text-graphite",
    divider: "border-carbon/15",
    cta: "text-cobalt hover:text-carbon",
    span: "md:col-span-6",
  },
};

function ServiceCard({ service, onSelect }: { service: Service; onSelect: (id: string) => void }) {
  const style = cardStyles[service.variant];

  return (
    <article
      data-reveal-item
      data-theme={service.variant === "cobalt" ? "cobalt" : service.variant === "carbon" ? "carbon" : undefined}
      className={cn(
        "group relative flex flex-col justify-between border p-7 transition-colors duration-300 sm:p-9",
        style.wrapper,
        style.span,
      )}
    >
      <div>
        <div className="flex items-center justify-between gap-4">
          <span className={cn("label-mono", style.number)}>{service.number} / SERVICE</span>
          <span aria-hidden className={cn("h-2 w-2", service.variant === "cobalt" ? "bg-white" : "bg-cobalt")} />
        </div>

        <h3 className="mt-6 font-display text-[length:var(--text-h3)] font-semibold tracking-tight">
          {service.title}
        </h3>
        <p className={cn("mt-3 max-w-md text-sm leading-relaxed sm:text-base", style.muted)}>{service.summary}</p>

        <ul className={cn("mt-7 grid gap-2.5 border-t pt-6 text-sm sm:grid-cols-2", style.divider)}>
          {service.items.map((item) => (
            <li key={item} className="flex items-center gap-2.5">
              <span aria-hidden className={cn("h-px w-3 shrink-0", service.variant === "cobalt" ? "bg-white/70" : "bg-cobalt")} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className={cn("mt-8 flex items-center justify-between border-t pt-5", style.divider)}>
        <button
          type="button"
          onClick={() => onSelect(service.id)}
          className={cn(
            "group/btn inline-flex min-h-11 items-center gap-2.5 font-display text-sm font-medium tracking-tight transition-colors",
            style.cta,
          )}
        >
          <span>Discuss {service.title}</span>
          <ArrowGlyph />
        </button>
      </div>
    </article>
  );
}

export function ServicesSection() {
  const { selectService } = useConsultation();

  return (
    <section id="services" className="border-b border-carbon/12 bg-ivory section-y">
      <div className="container-x">
        <div className="max-w-3xl space-y-5">
          <SectionLabel number="01">Our Expertise</SectionLabel>
          <h2 className="font-display text-[length:var(--text-h2)] font-semibold tracking-tight text-carbon">
            <RevealLines lines={["Intelligence meets execution."]} trigger="scroll" />
          </h2>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-12" data-reveal-stagger>
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} onSelect={selectService} />
          ))}
        </div>
      </div>
    </section>
  );
}
