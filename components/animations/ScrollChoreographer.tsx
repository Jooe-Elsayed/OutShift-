"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollPresets } from "@/lib/motion";

/**
 * Single GSAP ScrollTrigger controller for scroll-driven reveals and timeline
 * progress across the landing page. Respects `prefers-reduced-motion` and
 * cleans up cleanly on unmount.
 */
export function ScrollChoreographer() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Masked headline lines
      gsap.utils.toArray<HTMLElement>("[data-reveal-lines]").forEach((group) => {
        const lines = group.querySelectorAll<HTMLElement>("[data-line]");
        if (!lines.length) return;
        gsap.from(lines, {
          yPercent: scrollPresets.lines.yPercent,
          duration: scrollPresets.lines.duration,
          ease: scrollPresets.lines.ease,
          stagger: scrollPresets.lines.stagger,
          clearProps: "transform",
          scrollTrigger: { trigger: group, start: scrollPresets.lines.start, once: true },
        });
      });

      // Standard block reveals
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: scrollPresets.reveal.y,
          duration: scrollPresets.reveal.duration,
          ease: scrollPresets.reveal.ease,
          clearProps: "opacity,transform",
          scrollTrigger: { trigger: el, start: scrollPresets.reveal.start, once: true },
        });
      });

      // Staggered grids/lists
      gsap.utils.toArray<HTMLElement>("[data-reveal-stagger]").forEach((container) => {
        const items = container.querySelectorAll<HTMLElement>("[data-reveal-item]");
        if (!items.length) return;
        gsap.from(items, {
          opacity: 0,
          y: 28,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.08,
          clearProps: "opacity,transform",
          scrollTrigger: { trigger: container, start: "top 86%", once: true },
        });
      });

      // Scroll-driven process line
      const line = document.querySelector<HTMLElement>("[data-process-progress]");
      const processSection = document.querySelector<HTMLElement>("#approach");
      if (line && processSection) {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: processSection,
              start: "top 68%",
              end: "bottom 72%",
              scrub: 0.5,
            },
          },
        );
      }

      // Subtle scrubbed shift mark in the manifesto
      const shiftUpper = document.querySelector<HTMLElement>("[data-manifesto-upper]");
      const shiftLower = document.querySelector<HTMLElement>("[data-manifesto-lower]");
      const manifestoSection = document.querySelector<HTMLElement>("#manifesto");
      if (shiftUpper && shiftLower && manifestoSection) {
        gsap.to(shiftUpper, {
          x: 18,
          ease: "none",
          scrollTrigger: { trigger: manifestoSection, start: "top bottom", end: "bottom top", scrub: 0.6 },
        });
        gsap.to(shiftLower, {
          x: -18,
          ease: "none",
          scrollTrigger: { trigger: manifestoSection, start: "top bottom", end: "bottom top", scrub: 0.6 },
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return null;
}
