import { cn } from "@/lib/utils";

type RevealLinesProps = {
  lines: string[];
  className?: string;
  lineClassName?: string;
  /** Mark specific line indexes with a highlight class. */
  highlight?: { indexes: number[]; className: string };
  /**
   * "load"   → CSS entrance on first paint (hero).
   * "scroll" → masked reveal driven by GSAP ScrollTrigger.
   */
  trigger?: "load" | "scroll";
  startIndex?: number;
};

/** Editorial headline lines with a text-mask reveal. Renders real text for SEO. */
export function RevealLines({
  lines,
  className,
  lineClassName,
  highlight,
  trigger = "scroll",
  startIndex = 0,
}: RevealLinesProps) {
  return (
    <span className={cn("block", className)} data-reveal-lines={trigger === "scroll" ? "" : undefined}>
      {lines.map((line, i) => (
        <span key={`${line}-${i}`} className="reveal-line">
          <span
            data-line
            style={trigger === "load" ? ({ "--i": i + startIndex } as React.CSSProperties) : undefined}
            className={cn(
              trigger === "load" ? undefined : "will-change-transform",
              lineClassName,
              highlight?.indexes.includes(i) && highlight.className,
            )}
          >
            {line}
          </span>
        </span>
      ))}
    </span>
  );
}
