import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.name} handles consultation enquiries and website data.`,
};

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="section-y bg-ivory">
        <div className="container-x max-w-3xl space-y-8">
          <p className="label-mono text-cobalt">LEGAL / PRIVACY</p>
          <h1 className="font-display text-[length:var(--text-h2)] font-semibold tracking-tight text-carbon">
            Privacy Policy
          </h1>

          <div className="space-y-6 text-base leading-relaxed text-graphite">
            <p>
              {siteConfig.name} collects only the information you voluntarily submit through our consultation form
              (such as your name, business name, email address, phone number, selected service, estimated budget, and
              project details).
            </p>
            <p>
              We use this information solely to respond to your enquiry, prepare for a discovery conversation, and
              discuss potential services. We do not sell your personal information to third parties.
            </p>
            <p>
              Form submissions are transmitted securely to our internal workflow system. To request access to,
              correction of, or deletion of your enquiry details, please reach out via our{" "}
              <Link href="/#contact" className="text-cobalt underline underline-offset-4">
                contact form
              </Link>
              .
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
