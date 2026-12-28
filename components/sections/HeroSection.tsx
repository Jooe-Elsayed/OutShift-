import Link from "next/link";
import { contactHref, hero } from "@/config/content";
import { ArrowGlyph, buttonClasses } from "@/components/ui/Button";
import { RevealLines } from "@/components/animations/RevealLines";
import { Magnetic } from "@/components/animations/Magnetic";
import { HeroVisual } from "@/components/three/HeroCanvas";

export function HeroSection() {
  const allLines = [...hero.headline, ...hero.highlight];

  return (
    <section id="top" className="relative overflow-hidden border-b border-carbon/12 bg-ivory">
      <div className="container-x grid min-h-[calc(100svh-var(--header-h))] grid-cols-1 items-center gap-7 py-8 sm:gap-12 sm:py-14 lg:grid-cols-12 lg:gap-10 lg:py-20">
        {/* Left editorial column */}
        <div className="space-y-5 sm:space-y-8 lg:col-span-7">
          <p className="label-mono fade-up inline-flex items-center gap-3 text-carbon" style={{ "--i": 0 } as React.CSSProperties}>
            <span aria-hidden className="inline-block size-2 bg-cobalt" />
            <span>{hero.label}</span>
          </p>

          <h1 className="font-display text-[length:var(--text-mega)] font-semibold uppercase leading-[0.95] tracking-[-0.045em] text-carbon sm:leading-[0.9]">
            <RevealLines
              lines={allLines}
              trigger="load"
              highlight={{
                indexes: hero.highlight.map((_, i) => hero.headline.length + i),
                className: "text-cobalt",
              }}
            />
          </h1>

          <p
            className="fade-up max-w-xl text-base leading-relaxed text-graphite sm:text-[length:var(--text-lead)]"
            style={{ "--i": 3 } as React.CSSProperties}
          >
            {hero.body}
          </p>

          <div
            className="fade-up grid grid-cols-2 gap-2 pt-1 sm:flex sm:flex-wrap sm:items-center sm:gap-4 sm:pt-2"
            style={{ "--i": 4 } as React.CSSProperties}
          >
            <Magnetic>
              <Link href={contactHref} className={buttonClasses("primary", "max-sm:w-full max-sm:gap-1.5 max-sm:px-2 max-sm:text-sm")}>
                <span>{hero.primaryCta}</span>
                <ArrowGlyph />
              </Link>
            </Magnetic>
            <Link href="/#services" className={buttonClasses("secondary", "max-sm:gap-1.5 max-sm:px-2 max-sm:text-sm")}>
              <span className="sm:hidden">Our Services</span>
              <span className="hidden sm:inline">{hero.secondaryCta}</span>
              <ArrowGlyph direction="down" />
            </Link>
          </div>
        </div>

        {/* Right 3D sculpture column */}
        <div className="flex items-center justify-center lg:col-span-5 lg:justify-end">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
