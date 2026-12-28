"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { projects } from "@/config/content";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ArrowGlyph, buttonClasses } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useConsultation } from "@/components/layout/ConsultationContext";
import { easeOutExpo } from "@/lib/motion";
import type { Project } from "@/types";

function ProjectGraphic({ variant }: { variant: Project["visual"] }) {
  if (variant === "pipeline") {
    return (
      <svg viewBox="0 0 480 280" className="h-full w-full" aria-hidden="true">
        <rect width="480" height="280" fill="#F1F0EB" />
        <g stroke="#141414" strokeOpacity="0.1" strokeWidth="1">
          <path d="M0 70H480M0 140H480M0 210H480M120 0V280M240 0V280M360 0V280" />
        </g>
        <path d="M60 140H165M195 140H285M315 140H420" stroke="#2447FF" strokeWidth="2.5" />
        <path d="M165 140C205 140 205 80 285 80M165 140C205 140 205 200 285 200" stroke="#141414" strokeOpacity="0.35" strokeWidth="1.5" fill="none" strokeDasharray="4 4" />
        <rect x="36" y="116" width="48" height="48" fill="#141414" />
        <rect x="156" y="116" width="48" height="48" fill="#2447FF" />
        <rect x="276" y="56" width="48" height="48" fill="#DCE3FF" stroke="#2447FF" strokeWidth="1.5" />
        <rect x="276" y="116" width="48" height="48" fill="#FFFFFF" stroke="#141414" strokeWidth="1.5" />
        <rect x="276" y="176" width="48" height="48" fill="#DCE3FF" stroke="#2447FF" strokeWidth="1.5" />
        <circle cx="420" cy="140" r="24" fill="#2447FF" />
      </svg>
    );
  }
  if (variant === "support") {
    return (
      <svg viewBox="0 0 480 280" className="h-full w-full" aria-hidden="true">
        <rect width="480" height="280" fill="#141414" />
        <g stroke="#FFFFFF" strokeOpacity="0.1" strokeWidth="1">
          <path d="M0 70H480M0 140H480M0 210H480M120 0V280M240 0V280M360 0V280" />
        </g>
        <circle cx="240" cy="140" r="88" fill="none" stroke="#2447FF" strokeWidth="2" />
        <circle cx="240" cy="140" r="56" fill="none" stroke="#DCE3FF" strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="5 5" />
        <path d="M212 138A28 28 0 0 1 268 138Z" fill="#2447FF" />
        <path d="M204 144A28 28 0 0 0 260 144Z" fill="#FFFFFF" />
        <rect x="64" y="68" width="96" height="32" fill="#FFFFFF" fillOpacity="0.1" stroke="#FFFFFF" strokeOpacity="0.3" />
        <rect x="320" y="180" width="96" height="32" fill="#2447FF" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 480 280" className="h-full w-full" aria-hidden="true">
      <rect width="480" height="280" fill="#DCE3FF" />
      <g stroke="#2447FF" strokeOpacity="0.18" strokeWidth="1">
        <path d="M0 70H480M0 140H480M0 210H480M120 0V280M240 0V280M360 0V280" />
      </g>
      <rect x="68" y="168" width="52" height="64" fill="#FFFFFF" stroke="#141414" strokeWidth="1.5" />
      <rect x="148" y="132" width="52" height="100" fill="#141414" />
      <rect x="228" y="96" width="52" height="136" fill="#2447FF" />
      <rect x="308" y="56" width="104" height="176" fill="#FFFFFF" stroke="#2447FF" strokeWidth="2" />
      <path d="M94 148L174 112L254 78L360 44" fill="none" stroke="#2447FF" strokeWidth="2.5" />
      <circle cx="360" cy="44" r="7" fill="#2447FF" />
    </svg>
  );
}

export function WorkSection() {
  const [selected, setSelected] = useState<Project | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const { selectService } = useConsultation();

  useEffect(() => {
    if (!selected) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  return (
    <section id="work" className="border-b border-carbon/12 bg-white section-y">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl space-y-5">
            <SectionLabel number="04">Selected Work</SectionLabel>
            <SectionHeading lead="Ideas into" accent="impact." />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-graphite">
            Concept architectures and solution demonstrations illustrating how we design connected systems.
          </p>
        </div>

        <div className="mt-8 sm:mt-14 grid gap-6 lg:grid-cols-3" data-reveal-stagger>
          {projects.map((project) => (
            <article
              key={project.slug}
              data-reveal-item
              className="group flex flex-col justify-between border border-carbon/15 bg-ivory transition-colors duration-300 hover:border-cobalt"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-carbon/12">
                  <div className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] motion-reduce:transition-none">
                    <ProjectGraphic variant={project.visual} />
                  </div>
                  <span className="label-mono absolute left-4 top-4 bg-white/95 px-2.5 py-1 text-carbon">
                    {project.label}
                  </span>
                </div>

                <div className="p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="label-mono text-cobalt">{project.index} / DEMONSTRATION</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-carbon">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-graphite">{project.summary}</p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="border border-carbon/12 bg-white px-2.5 py-1 font-mono text-[11px] text-carbon/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-carbon/12 px-6 py-4 sm:px-7">
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="group/btn inline-flex min-h-11 items-center gap-2.5 font-display text-sm font-medium text-carbon transition-colors hover:text-cobalt"
                >
                  <span>View Project</span>
                  <ArrowGlyph />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Accessible Project Detail Modal */}
      <AnimatePresence>
        {selected ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-carbon/65 p-4 sm:p-6"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelected(null);
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.32, ease: easeOutExpo }}
              className="max-h-[calc(100dvh-2rem)] w-full max-w-3xl overflow-y-auto overscroll-contain sm:max-h-[90dvh] border border-carbon/20 bg-ivory text-carbon shadow-2xl"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between gap-2 border-b border-carbon/12 bg-ivory px-4 py-3 sm:px-8 sm:py-4">
                <div className="flex items-center gap-3">
                  <span className="label-mono text-cobalt">{selected.index}</span>
                  <span className="label-mono border border-carbon/15 bg-white px-2.5 py-1 text-carbon">
                    {selected.label}
                  </span>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  aria-label="Close project details"
                  onClick={() => setSelected(null)}
                  className="inline-flex size-11 shrink-0 items-center justify-center border border-carbon/15 bg-white text-carbon transition-colors hover:border-cobalt hover:text-cobalt"
                >
                  <X className="size-4" aria-hidden />
                </button>
              </div>

              <div className="aspect-[16/8] w-full border-b border-carbon/12">
                <ProjectGraphic variant={selected.visual} />
              </div>

              <div className="space-y-6 p-4 sm:space-y-8 sm:p-8">
                <div>
                  <h3 id="project-modal-title" className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
                    {selected.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-graphite">{selected.summary}</p>
                </div>

                <div className="grid gap-6 border-t border-carbon/12 pt-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <p className="label-mono text-cobalt">Business Challenge</p>
                    <p className="text-sm leading-relaxed text-graphite">{selected.challenge}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="label-mono text-cobalt">Proposed Solution</p>
                    <p className="text-sm leading-relaxed text-graphite">{selected.solution}</p>
                  </div>
                </div>

                <div className="space-y-3 border-t border-carbon/12 pt-6">
                  <p className="label-mono text-graphite">Key Capabilities</p>
                  <ul className="grid gap-2.5 text-sm sm:grid-cols-2">
                    {selected.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 bg-cobalt" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3 border-t border-carbon/12 pt-6">
                  <p className="label-mono text-graphite">Relevant Technologies</p>
                  <div className="flex flex-wrap gap-2">
                    {selected.technologies.map((tech) => (
                      <span key={tech} className="border border-carbon/15 bg-white px-3 py-1 font-mono text-xs">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-carbon/12 pt-6">
                  <p className="label-mono text-graphite">CONCEPTUAL ARCHITECTURE — TAILORED TO YOUR STACK</p>
                  <button
                    type="button"
                    onClick={() => {
                      const slug = selected.slug;
                      setSelected(null);
                      const mappedService =
                        slug === "intelligent-sales-pipeline"
                          ? "sales-automation"
                          : slug === "ai-customer-support-system"
                            ? "ai-solutions"
                            : "ai-marketing";
                      selectService(mappedService);
                    }}
                    className={buttonClasses("primary", "max-sm:w-full max-sm:px-3 max-sm:text-sm")}
                  >
                    <span>Build Something Similar</span>
                    <ArrowGlyph />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
