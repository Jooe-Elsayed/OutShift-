import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "inverse" | "ghost-light" | "dark";

const base =
  "group/btn relative inline-flex min-h-12 items-center justify-center gap-3 overflow-hidden px-6 py-3.5 font-display text-[0.95rem] font-medium tracking-[-0.01em] transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-cobalt text-white hover:bg-carbon",
  secondary: "border border-carbon/80 text-carbon hover:bg-carbon hover:text-ivory",
  inverse: "bg-white text-cobalt hover:bg-carbon hover:text-white",
  "ghost-light": "border border-white/60 text-white hover:bg-white hover:text-cobalt",
  dark: "bg-carbon text-ivory hover:bg-cobalt",
};

export function buttonClasses(variant: ButtonVariant = "primary", className?: string) {
  return cn(base, variants[variant], className);
}

/** Arrow glyph that nudges diagonally on hover. */
export function ArrowGlyph({ className, direction = "up-right" }: { className?: string; direction?: "up-right" | "down" | "right" }) {
  const rotate = direction === "down" ? "rotate-90" : direction === "right" ? "rotate-45" : "";
  return (
    <span aria-hidden className={cn("relative inline-block size-4 overflow-hidden", className)}>
      <span className={cn("absolute inset-0", rotate)}>
        <svg viewBox="0 0 16 16" className="absolute inset-0 size-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:-translate-y-4 group-hover/btn:translate-x-4 group-hover:-translate-y-4 group-hover:translate-x-4 motion-reduce:transition-none">
          <path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
        <svg viewBox="0 0 16 16" className="absolute inset-0 size-4 -translate-x-4 translate-y-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-0 group-hover/btn:translate-y-0 group-hover:translate-x-0 group-hover:translate-y-0 motion-reduce:transition-none">
          <path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </span>
    </span>
  );
}
