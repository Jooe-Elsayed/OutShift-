"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { integrationLegend, workflowNodes } from "@/config/workflow";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { RevealLines } from "@/components/animations/RevealLines";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function WorkflowSection() {
  const [activeId, setActiveId] = useState(workflowNodes[0]!.id);
  const activeNode = workflowNodes.find((n) => n.id === activeId) ?? workflowNodes[0]!;
  const ActiveIcon = activeNode.icon;

  return (
    <section id="systems" className="border-b border-carbon/12 bg-white section-y">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl space-y-5">
            <SectionLabel number="02">Smarter Systems</SectionLabel>
            <h2 className="font-display text-[length:var(--text-h2)] font-semibold tracking-tight text-carbon">
              <RevealLines lines={["Everything works better", "when it works together."]} trigger="scroll" />
            </h2>
          </div>
          <p className="label-mono max-w-xs text-graphite">
            CONCEPTUAL ARCHITECTURE — SELECT ANY NODE TO INSPECT ITS ROLE
          </p>
        </div>

        {/* Interactive workflow diagram */}
        <div className="mt-14 border border-carbon/15 bg-ivory p-5 tech-grid sm:p-8 lg:p-10" data-reveal>
          {/* Connected node strip */}
          <div
            role="tablist"
            aria-label="Connected automation workflow stages"
            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6"
          >
            {workflowNodes.map((node, index) => {
              const Icon = node.icon;
              const isSelected = node.id === activeNode.id;

              return (
                <div key={node.id} className="relative flex items-stretch">
                  <button
                    type="button"
                    role="tab"
                    id={`workflow-tab-${node.id}`}
                    aria-selected={isSelected}
                    aria-controls="workflow-detail-panel"
                    onClick={() => setActiveId(node.id)}
                    className={cn(
                      "group relative flex w-full flex-col justify-between border p-4 text-left transition-all duration-300",
                      isSelected
                        ? "border-cobalt bg-cobalt text-white shadow-[0_12px_30px_rgba(36,71,255,0.22)]"
                        : "border-carbon/15 bg-white text-carbon hover:border-cobalt",
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={cn("label-mono", isSelected ? "text-white/80" : "text-graphite")}>
                        {node.step}
                      </span>
                      <Icon
                        className={cn("size-4", isSelected ? "text-white" : "text-cobalt")}
                        aria-hidden
                      />
                    </div>
                    <div className="mt-6">
                      <p className="font-display text-base font-semibold leading-snug">{node.title}</p>
                    </div>
                  </button>

                  {/* Animated data packet between nodes on large screens */}
                  {index < workflowNodes.length - 1 ? (
                    <div
                      aria-hidden
                      className="pointer-events-none hidden w-3 shrink-0 items-center justify-center lg:flex"
                    >
                      <div className="relative h-px w-full bg-carbon/25">
                        <span
                          className="absolute top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-cobalt motion-safe:animate-[packet_2.4s_cubic-bezier(0.76,0,0.24,1)_infinite]"
                          style={{ animationDelay: `${index * 320}ms` }}
                        />
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Selected node detail panel */}
          <div
            id="workflow-detail-panel"
            role="tabpanel"
            aria-labelledby={`workflow-tab-${activeNode.id}`}
            className="mt-6 border border-carbon/15 bg-white p-6 sm:p-8"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: easeOutExpo }}
                className="grid gap-6 lg:grid-cols-12 lg:items-center"
              >
                <div className="space-y-3 lg:col-span-8">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex size-9 items-center justify-center bg-ice text-cobalt">
                      <ActiveIcon className="size-4" aria-hidden />
                    </span>
                    <span className="label-mono text-cobalt">
                      STAGE {activeNode.step} — {activeNode.role}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-carbon sm:text-3xl">{activeNode.title}</h3>
                  <p className="max-w-2xl text-base leading-relaxed text-graphite">{activeNode.description}</p>
                </div>

                <div className="space-y-3 border-t border-carbon/12 pt-5 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                  <p className="label-mono text-graphite">CONNECTED TOOLS</p>
                  <div className="flex flex-wrap gap-2">
                    {activeNode.integrations.map((tool) => {
                      const ToolIcon = tool.icon;
                      return (
                        <span
                          key={tool.label}
                          className="inline-flex items-center gap-2 border border-carbon/15 bg-ivory px-3 py-1.5 font-mono text-xs text-carbon"
                        >
                          <ToolIcon className="size-3.5 text-cobalt" aria-hidden />
                          <span>{tool.label}</span>
                        </span>
                      );
                    })}
                  </div>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        const idx = workflowNodes.findIndex((n) => n.id === activeNode.id);
                        const next = workflowNodes[(idx + 1) % workflowNodes.length]!;
                        setActiveId(next.id);
                      }}
                      className="label-mono inline-flex items-center gap-2 text-cobalt hover:text-carbon"
                    >
                      <span>Next stage</span>
                      <ArrowRight className="size-3.5" aria-hidden />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Ecosystem icon bar */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-carbon/12 pt-5">
            <span className="label-mono text-graphite">TYPICAL INTEGRATIONS</span>
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {integrationLegend.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.label} className="inline-flex items-center gap-2 font-mono text-xs text-carbon/80">
                    <Icon className="size-3.5 text-cobalt" aria-hidden />
                    <span>{item.label}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
