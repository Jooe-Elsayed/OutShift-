import { services } from "@/config/content";
import { siteConfig } from "@/config/site";

/**
 * Organization and Service JSON-LD using only verified/configured values.
 * Never fabricates contact details, social URLs, or ratings.
 */
export function buildJsonLd() {
  const organization: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    slogan: siteConfig.tagline,
    logo: `${siteConfig.url}/brand/outshift-avatar.png`,
  };

  if (siteConfig.socials.length > 0) {
    organization.sameAs = siteConfig.socials.map((s) => s.href);
  }
  if (siteConfig.contact.email) {
    organization.email = siteConfig.contact.email;
  }
  if (siteConfig.contact.phone) {
    organization.telephone = siteConfig.contact.phone;
  }

  const serviceCatalog = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${siteConfig.name} Services`,
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.summary,
        provider: {
          "@type": "Organization",
          name: siteConfig.name,
          url: siteConfig.url,
        },
      },
    })),
  };

  return [organization, serviceCatalog];
}
