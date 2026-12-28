import { RevealLines } from "@/components/animations/RevealLines";
import { ShiftMark } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  lead: string;
  accent: string;
  featured?: boolean;
  inverse?: boolean;
};

export function SectionHeading({ lead, accent, featured, inverse }: SectionHeadingProps) {
  const hasPeriod = accent.endsWith(".");
  const headline = (
    <>
      {lead}{" "}
      <span className={cn("whitespace-nowrap font-medium italic", inverse ? "text-ice" : "text-cobalt")}>
        {hasPeriod ? accent.slice(0, -1) : accent}
        {hasPeriod && (
          <>
            <span className="sr-only">.</span>
            <ShiftMark className="ml-[0.05em] inline-block size-[0.27em] align-[-0.03em]" />
          </>
        )}
      </span>
    </>
  );

  return (
    <h2
      className={cn(
        "font-display font-semibold leading-[1.08] tracking-[-0.04em]",
        featured ? "max-w-[16ch] text-display" : "text-section",
      )}
    >
      <RevealLines lines={[headline]} />
    </h2>
  );
}
