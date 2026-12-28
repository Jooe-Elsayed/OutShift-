import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { contactHref, navigation, services } from "@/config/content";
import { siteConfig } from "@/config/site";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  const year = new Date().getFullYear();
  const hasContactDetails = Boolean(
    siteConfig.contact.email || siteConfig.contact.phone || siteConfig.contact.location,
  );

  return (
    <footer data-theme="carbon" className="border-t border-carbon bg-carbon text-ivory">
      <div className="container-x py-12 sm:py-20">
        <div className="grid grid-cols-[2fr_3fr] gap-x-4 gap-y-8 sm:grid-cols-2 sm:gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="col-span-2 space-y-5 lg:col-span-4">
            <Link href="/#top" aria-label="OUTSHIFT — Back to top" className="group inline-flex text-white">
              <Logo className="h-7 w-auto" symbolClassName="text-cobalt" />
            </Link>
            <p className="font-display text-xl font-medium tracking-tight text-white">{siteConfig.tagline}</p>
            <p className="max-w-sm text-sm leading-relaxed text-ivory/70">{siteConfig.coreMessage}</p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <p className="label-mono mb-4 text-ivory/50">Navigation</p>
            <ul className="text-sm lg:space-y-2.5">
              {navigation.map((item) => (
                <li key={item.id}>
                  <Link href={item.href} className="inline-flex min-h-10 items-center text-ivory/80 transition-colors lg:min-h-0 hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={contactHref} className="inline-flex min-h-10 items-center text-ivory/80 transition-colors lg:min-h-0 hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <p className="label-mono mb-4 text-ivory/50">Services</p>
            <ul className="text-sm lg:space-y-2.5">
              {services.map((service) => (
                <li key={service.id}>
                  <Link href="/#services" className="inline-flex min-h-10 items-center text-ivory/80 transition-colors lg:min-h-0 hover:text-white">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Socials */}
          <div className="col-span-2 space-y-6 lg:col-span-3">
            <div>
              <p className="label-mono mb-4 text-ivory/50">Contact</p>
              {hasContactDetails ? (
                <ul className="space-y-2.5 text-sm text-ivory/80">
                  {siteConfig.contact.email ? (
                    <li>
                      <a href={`mailto:${siteConfig.contact.email}`} className="transition-colors hover:text-white">
                        {siteConfig.contact.email}
                      </a>
                    </li>
                  ) : null}
                  {siteConfig.contact.phone ? (
                    <li>
                      <a href={`tel:${siteConfig.contact.phone}`} className="transition-colors hover:text-white">
                        {siteConfig.contact.phone}
                      </a>
                    </li>
                  ) : null}
                  {siteConfig.contact.location ? <li>{siteConfig.contact.location}</li> : null}
                </ul>
              ) : (
                <p className="text-sm text-ivory/75">
                  Start a conversation through our{" "}
                  <Link href={contactHref} className="underline decoration-cobalt underline-offset-4 hover:text-white">
                    consultation form
                  </Link>
                  .
                </p>
              )}
            </div>

            {siteConfig.socials.length > 0 ? (
              <div>
                <p className="label-mono mb-3 text-ivory/50">Follow</p>
                <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  {siteConfig.socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center text-ivory/80 transition-colors lg:min-h-0 hover:text-white"
                      >
                        {social.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 sm:mt-16 flex flex-col gap-4 border-t border-white/12 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-ivory/60">
            <span>© {year} {siteConfig.name}. All rights reserved.</span>
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms of Use
            </Link>
          </div>

          <a
            href="#top"
            className="label-mono inline-flex min-h-10 items-center gap-2 text-ivory/80 transition-colors hover:text-white"
          >
            <span>Back to Top</span>
            <ArrowUp className="size-3.5" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
