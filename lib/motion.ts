import type { Transition, Variants } from "framer-motion";

/**
 * Motion responsibilities
 * ───────────────────────
 * • Framer Motion — state & interaction driven motion (menus, accordion,
 *   modals, magnetic CTAs, workflow selection, hover states).
 * • GSAP + ScrollTrigger — scroll-driven motion only (section reveals,
 *   scrubbed typography, timeline progress). See components/animations.
 * • CSS — first-paint hero entrance (no JS needed for LCP).
 */

export const easeOutExpo = [0.16, 1, 0.3, 1] as const;
export const easeInOutQuart = [0.76, 0, 0.24, 1] as const;

export const springSoft: Transition = { type: "spring", stiffness: 180, damping: 22, mass: 0.6 };
export const springSnappy: Transition = { type: "spring", stiffness: 420, damping: 32 };

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOutExpo } },
};

export const stagger = (staggerChildren = 0.06, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
});

/** Scroll animation presets shared by GSAP effects. */
export const scrollPresets = {
  reveal: { y: 40, duration: 1.1, ease: "expo.out", stagger: 0.08, start: "top 88%" },
  lines: { yPercent: 105, duration: 1.2, ease: "expo.out", stagger: 0.09, start: "top 85%" },
} as const;
