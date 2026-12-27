"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { faqs } from "@/config/content";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { RevealLines } from "@/components/animations/RevealLines";
import { easeOutExpo } from "@/lib/motion";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="border-b border-carbon/12 bg-white section-y">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-4">
          <SectionLabel number="06">Questions</SectionLabel>
          <h2 className="font-display text-[length:var(--text-h2)] font-semibold tracking-tight text-carbon">
            <RevealLines lines={["Clear answers."]} trigger="scroll" />
          </h2>
          <p className="text-base leading-relaxed text-graphite">
            Straightforward details on how we work, what we build, and how engagements begin.
          </p>
        </div>

        <div className="divide-y divide-carbon/15 border-y border-carbon/15 lg:col-span-8" data-reveal>
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const triggerId = `faq-trigger-${index}`;

            return (
              <div key={faq.question}>
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-cobalt"
                  >
                    <span className="font-display text-lg font-medium tracking-tight text-carbon sm:text-xl">
                      {faq.question}
                    </span>
                    <span
                      aria-hidden
                      className="inline-flex size-9 shrink-0 items-center justify-center border border-carbon/15 text-cobalt"
                    >
                      {isOpen ? <Minus className="size-4" /> : <Plus className="size-4" />}
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: easeOutExpo }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-6 pr-12 text-base leading-relaxed text-graphite">{faq.answer}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
