import { LOCKUP, SHIFT_MARK, SHIFT_MARK_VIEWBOX, WORDMARK } from "@/lib/brand/marks";
import { cn } from "@/lib/utils";

type MarkProps = {
  className?: string;
  title?: string;
  /** When true, halves shift further apart on parent `.group` hover/focus. */
  interactive?: boolean;
};

/** The Shift Mark — standalone symbol. Colour follows `currentColor`. */
export function ShiftMark({ className, title, interactive = false }: MarkProps) {
  const motion = "transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none";
  return (
    <svg
      viewBox={SHIFT_MARK_VIEWBOX}
      className={className}
      fill="currentColor"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      <path
        d={SHIFT_MARK.upper}
        className={cn(interactive && motion, interactive && "group-hover:translate-x-[4px] group-focus-visible:translate-x-[4px]")}
      />
      <path
        d={SHIFT_MARK.lower}
        className={cn(interactive && motion, interactive && "group-hover:-translate-x-[4px] group-focus-visible:-translate-x-[4px]")}
      />
    </svg>
  );
}

/** Wordmark paths only (stroke = currentColor). */
function WordmarkPaths() {
  return (
    <g fill="none" stroke="currentColor" strokeWidth={WORDMARK.stroke} strokeLinecap="butt" strokeLinejoin="miter">
      <circle cx={WORDMARK.ring.cx} cy={WORDMARK.ring.cy} r={WORDMARK.ring.r} />
      {WORDMARK.strokes.map((d) => (
        <path key={d} d={d} />
      ))}
    </g>
  );
}

type LogoProps = {
  className?: string;
  /** Colour of the symbol; wordmark uses currentColor. */
  symbolClassName?: string;
  title?: string;
  interactive?: boolean;
};

/** Primary horizontal lock-up: Shift Mark + custom wordmark. */
export function Logo({ className, symbolClassName = "text-cobalt", title = "OUTSHIFT", interactive = true }: LogoProps) {
  const motion = "transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none";
  return (
    <svg viewBox={`0 0 ${LOCKUP.width} ${LOCKUP.height}`} className={className} role="img" focusable="false">
      <title>{title}</title>
      <g transform={`scale(${LOCKUP.symbolScale})`} className={symbolClassName} fill="currentColor">
        <path d={SHIFT_MARK.upper} className={cn(interactive && motion, interactive && "group-hover:translate-x-[5px] group-focus-visible:translate-x-[5px]")} />
        <path d={SHIFT_MARK.lower} className={cn(interactive && motion, interactive && "group-hover:-translate-x-[5px] group-focus-visible:-translate-x-[5px]")} />
      </g>
      <g transform={`translate(${LOCKUP.wordmarkX} 0)`}>
        <WordmarkPaths />
      </g>
    </svg>
  );
}
