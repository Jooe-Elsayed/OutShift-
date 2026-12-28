"use client";

import dynamic from "next/dynamic";
import { useRef, useSyncExternalStore } from "react";
import { SHIFT_MARK } from "@/lib/brand/marks";
import { useInView } from "@/hooks/useInView";

const ShiftSculptureCanvas = dynamic(
  () => import("@/components/three/ShiftSculpture").then((mod) => mod.ShiftSculptureCanvas),
  { ssr: false, loading: () => <StaticShiftVisual /> },
);

function hasWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Lightweight architectural SVG fallback for SSR, low-powered devices, or no-WebGL environments. */
export function StaticShiftVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-center" aria-hidden="true">
      <svg viewBox="0 0 400 400" className="h-[82%] w-[82%] max-w-[380px] drop-shadow-[0_24px_48px_rgba(36,71,255,0.18)]">
        <defs>
          <linearGradient id="shiftCobalt" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B5BFF" />
            <stop offset="100%" stopColor="#1B38D4" />
          </linearGradient>
        </defs>
        <circle cx="200" cy="200" r="158" fill="none" stroke="#141414" strokeOpacity="0.14" strokeWidth="1.5" strokeDasharray="6 8" />
        <ellipse cx="200" cy="200" rx="168" ry="62" transform="rotate(-24 200 200)" fill="none" stroke="#141414" strokeOpacity="0.45" strokeWidth="2" />
        <g transform="translate(88 96) scale(4)" fill="url(#shiftCobalt)">
          <path d={SHIFT_MARK.upper} />
          <path d={SHIFT_MARK.lower} opacity="0.92" />
        </g>
        <circle cx="340" cy="138" r="10" fill="#DCE3FF" stroke="#2447FF" strokeWidth="2" />
      </svg>
    </div>
  );
}

const noopSubscribe = () => () => {};

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getCanRender3DSnapshot() {
  const lowHardware = typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 2;
  return !lowHardware && hasWebGL();
}

export function HeroVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const inView = useInView(containerRef);
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotionSnapshot, () => false);
  const canRender3D = useSyncExternalStore(noopSubscribe, getCanRender3DSnapshot, () => false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointer.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.current.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
  };

  const handlePointerLeave = () => {
    pointer.current.x = 0;
    pointer.current.y = 0;
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative aspect-[5/4] w-full max-w-[540px] border border-carbon/12 bg-ivory/80 tech-grid sm:aspect-square"
    >
      {/* Subtle architectural frame markers */}
      <span aria-hidden className="label-mono absolute left-4 top-4 z-10 text-graphite">
        FIG. 01 — SHIFT FORM
      </span>
      <span aria-hidden className="label-mono absolute bottom-4 right-4 z-10 text-cobalt">
        INTERACTIVE 3D
      </span>
      <span aria-hidden className="pointer-events-none absolute -bottom-px -left-px h-3 w-3 border-b-2 border-l-2 border-cobalt" />
      <span aria-hidden className="pointer-events-none absolute -right-px -top-px h-3 w-3 border-r-2 border-t-2 border-cobalt" />

      <div className="absolute inset-x-0 inset-y-6 sm:inset-y-0">
        {canRender3D ? (
          <ShiftSculptureCanvas pointer={pointer} reducedMotion={reducedMotion} active={inView} />
        ) : (
          <StaticShiftVisual />
        )}
      </div>
    </div>
  );
}
