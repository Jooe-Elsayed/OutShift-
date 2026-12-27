import { brand } from "@/lib/brand/tokens";
import type { SocialLink } from "@/types";

const clean = (value: string | undefined) => {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
};

const isHttpUrl = (value: string | undefined) => {
  if (!value) return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
};

const siteUrl = (clean(process.env.NEXT_PUBLIC_SITE_URL) ?? "http://localhost:3000").replace(/\/$/, "");

/**
 * Social profiles are rendered only when a real URL is configured.
 * Values must be referenced statically so Next.js can inline NEXT_PUBLIC_* vars.
 */
const socialCandidates: { label: string; href: string | undefined }[] = [
  { label: "LinkedIn", href: clean(process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN) },
  { label: "Instagram", href: clean(process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM) },
  { label: "X", href: clean(process.env.NEXT_PUBLIC_SOCIAL_X) },
  { label: "YouTube", href: clean(process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE) },
  { label: "TikTok", href: clean(process.env.NEXT_PUBLIC_SOCIAL_TIKTOK) },
  { label: "Facebook", href: clean(process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK) },
];

export const siteConfig = {
  ...brand,
  url: siteUrl,
  title: "OUTSHIFT — AI, Automation & Digital Marketing Agency",
  description:
    "OUTSHIFT helps businesses grow smarter through artificial intelligence, intelligent automation, performance marketing, and premium digital experiences.",
  locale: "en_US",
  contact: {
    email: clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
    phone: clean(process.env.NEXT_PUBLIC_CONTACT_PHONE),
    location: clean(process.env.NEXT_PUBLIC_CONTACT_LOCATION),
  },
  socials: socialCandidates.filter((s): s is SocialLink => isHttpUrl(s.href)),
} as const;

export type SiteConfig = typeof siteConfig;
