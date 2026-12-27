"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { contactHref, navigation } from "@/config/content";
import { Logo } from "@/components/ui/Logo";
import { ArrowGlyph, buttonClasses } from "@/components/ui/Button";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 h-[var(--header-h)] w-full transition-colors duration-300",
        scrolled ? "border-b border-carbon/12 bg-ivory/95 backdrop-blur-md" : "border-b border-transparent bg-ivory",
      )}
    >
      <div className="container-x flex h-full items-center justify-between gap-6">
        {/* Left: OUTSHIFT logo */}
        <Link
          href="/#top"
          aria-label="OUTSHIFT — Home"
          className="group inline-flex min-h-11 items-center text-carbon"
        >
          <Logo className="h-6 w-auto sm:h-7" />
        </Link>

        {/* Center: Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="relative py-2 font-sans text-sm font-medium text-carbon/85 transition-colors hover:text-cobalt after:absolute after:bottom-1 after:left-0 after:h-[1.5px] after:w-0 after:bg-cobalt after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right: CTA + Mobile toggle */}
        <div className="flex items-center gap-3">
          <Link href={contactHref} className={cn(buttonClasses("primary"), "hidden min-h-10 px-5 py-2.5 text-sm sm:inline-flex")}>
            <span>Let&apos;s Talk</span>
            <ArrowGlyph />
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-11 items-center justify-center border border-carbon/20 text-carbon transition-colors hover:border-cobalt hover:text-cobalt lg:hidden"
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>

      {/* Animated mobile navigation */}
      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.32, ease: easeOutExpo }}
            className="fixed inset-x-0 top-[var(--header-h)] bottom-0 z-50 flex flex-col justify-between border-t border-carbon/12 bg-ivory px-[var(--gutter)] py-10 lg:hidden"
          >
            <nav aria-label="Mobile primary" className="flex flex-col">
              {navigation.map((item, index) => (
                <Link
                  key={item.id}
                  ref={index === 0 ? firstLinkRef : undefined}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between border-b border-carbon/12 py-5 font-display text-3xl font-semibold tracking-tight text-carbon transition-colors hover:text-cobalt"
                >
                  <span>{item.label}</span>
                  <span className="label-mono text-graphite">0{index + 1}</span>
                </Link>
              ))}
            </nav>

            <div className="space-y-4 pt-8">
              <Link
                href={contactHref}
                onClick={() => setOpen(false)}
                className={cn(buttonClasses("primary"), "w-full justify-between")}
              >
                <span>Let&apos;s Talk</span>
                <ArrowGlyph />
              </Link>
              <p className="label-mono text-graphite">OUTSHIFT — SHIFT BEYOND LIMITS.</p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
