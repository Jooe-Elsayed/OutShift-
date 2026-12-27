import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms governing use of the ${siteConfig.name} website.`,
};

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="section-y bg-ivory">
        <div className="container-x max-w-3xl space-y-8">
          <p className="label-mono text-cobalt">LEGAL / TERMS</p>
          <h1 className="font-display text-[length:var(--text-h2)] font-semibold tracking-tight text-carbon">
            Terms of Use
          </h1>

          <div className="space-y-6 text-base leading-relaxed text-graphite">
            <p>
              All content, visual assets, trademarks, and code published on this website are the property of{" "}
              {siteConfig.name} unless otherwise stated.
            </p>
            <p>
              Concept projects, interactive workflow visualizations, and solution demonstrations shown on this site are
              for informational and illustrative purposes and do not constitute a binding offer or guaranteed outcome.
            </p>
            <p>
              Any formal engagement with {siteConfig.name} is governed by a separate written agreement outlining scope,
              deliverables, timelines, and commercial terms.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
