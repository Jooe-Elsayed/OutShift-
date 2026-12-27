import { cn } from "@/lib/utils";

type SectionLabelProps = {
  number: string;
  children: React.ReactNode;
  className?: string;
  tone?: "dark" | "light";
};

/** Technical section label, e.g. "01 / OUR EXPERTISE". */
export function SectionLabel({ number, children, className, tone = "dark" }: SectionLabelProps) {
  return (
    <p
      className={cn(
        "label-mono flex items-center gap-3",
        tone === "dark" ? "text-carbon" : "text-white",
        className,
      )}
      data-reveal
    >
      <span className={tone === "dark" ? "text-cobalt" : "text-white"}>{number}</span>
      <span aria-hidden className={cn("h-px w-8", tone === "dark" ? "bg-carbon/30" : "bg-white/40")} />
      <span>{children}</span>
    </p>
  );
}
