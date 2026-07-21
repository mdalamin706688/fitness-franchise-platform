/**
 * Headless CMS content model (Sanity-compatible shape).
 * Swap adapters: Sanity / Contentful / Payload — same types.
 * Recommendation for ISI: Sanity (strong localization + live preview + Vercel).
 */

export type CmsHeroBanner = {
  id: string;
  headline: string;
  subhead: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  publishAt: string;
  unpublishAt: string;
  active: boolean;
};

export type CmsLandingPage = {
  slug: string;
  title: string;
  eyebrow: string;
  headline: string;
  body: string;
  heroImage: string;
  ctaLabel: string;
  ctaHref: string;
  offerCode?: string;
  published: boolean;
  seoTitle: string;
  seoDescription: string;
};

export type CmsPromo = {
  id: string;
  message: string;
  ctaLabel: string;
  ctaHref: string;
  publishAt: string;
  unpublishAt: string;
  active: boolean;
};

export type LocalListing = {
  provider: "yext" | "brightlocal";
  listingId: string;
  syncStatus: "synced" | "pending" | "error";
  lastSyncedAt: string;
  googleUrl?: string;
  appleUrl?: string;
  bingUrl?: string;
};

export const cmsHeroBanners: CmsHeroBanner[] = [
  {
    id: "hero-summer-2026",
    headline: "Boutique strength.\nNational standard.",
    subhead:
      "Coach-led small groups across 60+ U.S. studios. Real-time schedules, intro offers, and membership — built for franchise scale.",
    ctaLabel: "Start with intro offer",
    ctaHref: "/intro-offer",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2400&q=80",
    publishAt: "2026-06-01T00:00:00.000Z",
    unpublishAt: "2026-12-31T23:59:59.000Z",
    active: true,
  },
  {
    id: "hero-fall-2026",
    headline: "Fall unlock.\nTrain with intent.",
    subhead: "Limited intro pricing at participating studios — book your assessment this week.",
    ctaLabel: "Find a studio",
    ctaHref: "/locations",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=2400&q=80",
    publishAt: "2027-01-01T00:00:00.000Z",
    unpublishAt: "2027-03-01T00:00:00.000Z",
    active: true,
  },
];

export const cmsPromos: CmsPromo[] = [
  {
    id: "summer-unlock-2026",
    message: "Summer Unlock — Intro week from $49 at participating studios.",
    ctaLabel: "Claim intro offer",
    ctaHref: "/intro-offer",
    publishAt: "2026-06-01T00:00:00.000Z",
    unpublishAt: "2026-08-31T23:59:59.000Z",
    active: true,
  },
];

export const cmsLandings: CmsLandingPage[] = [
  {
    slug: "summer-unlock",
    title: "Summer Unlock",
    eyebrow: "Limited offer",
    headline: "One week. Real coaching. No soft start.",
    body: "Claim intro pricing at your local ISI® studio. Schedule loads live from Mindbody. UTM attribution passes through to HQ analytics.",
    heroImage:
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=2200&q=80",
    ctaLabel: "Claim $49 intro",
    ctaHref: "/intro-offer?utm_campaign=summer_unlock",
    offerCode: "SUMMER49",
    published: true,
    seoTitle: "Summer Unlock Intro Offer | ISI® Elite Training",
    seoDescription: "Limited summer intro offer at ISI® studios nationwide.",
  },
  {
    slug: "franchise-launch",
    title: "Franchise Launch",
    eyebrow: "Own a studio",
    headline: "Territory. Playbook. National demand.",
    body: "100+ territories awarded. Lead routing via GoHighLevel. Marketing, Mindbody ops, and SEO location templates included.",
    heroImage:
      "https://images.unsplash.com/photo-1558611848-73f7eb4001a1?auto=format&fit=crop&w=2200&q=80",
    ctaLabel: "Request franchise info",
    ctaHref: "/franchise#form",
    published: true,
    seoTitle: "Franchise Opportunities | ISI® Elite Training",
    seoDescription: "Explore ISI® Elite Training franchise territories and operator support.",
  },
  {
    slug: "new-year-reset",
    title: "New Year Reset",
    eyebrow: "Draft in CMS",
    headline: "Reset hard. Build for the year.",
    body: "Scheduled publish window — this landing stays unpublished until HQ flips it live in the CMS.",
    heroImage:
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=2200&q=80",
    ctaLabel: "Get notified",
    ctaHref: "/intro-offer",
    published: false,
    seoTitle: "New Year Reset | ISI®",
    seoDescription: "Upcoming ISI® New Year campaign landing.",
  },
];

export function getActiveHeroBanner(now = Date.now()) {
  return (
    cmsHeroBanners.find((b) => {
      if (!b.active) return false;
      const start = new Date(b.publishAt).getTime();
      const end = new Date(b.unpublishAt).getTime();
      return now >= start && now <= end;
    }) ?? cmsHeroBanners[0]
  );
}

export function getActivePromo(now = Date.now()) {
  return cmsPromos.find((p) => {
    if (!p.active) return false;
    const start = new Date(p.publishAt).getTime();
    const end = new Date(p.unpublishAt).getTime();
    return now >= start && now <= end;
  });
}

export function getLandingBySlug(slug: string) {
  return cmsLandings.find((l) => l.slug === slug);
}

export function getPublishedLandings() {
  return cmsLandings.filter((l) => l.published);
}

/** Deterministic listing sync metadata per location slug */
export function getListingForLocation(slug: string): LocalListing {
  const hash = slug.split("").reduce((n, c) => n + c.charCodeAt(0), 0);
  const statuses: LocalListing["syncStatus"][] = ["synced", "synced", "synced", "pending", "synced"];
  return {
    provider: hash % 2 === 0 ? "yext" : "brightlocal",
    listingId: `ISI-${slug.toUpperCase().slice(0, 12)}-${1000 + (hash % 9000)}`,
    syncStatus: statuses[hash % statuses.length],
    lastSyncedAt: new Date(Date.now() - (hash % 48) * 3600_000).toISOString(),
    googleUrl: `https://maps.google.com/?q=${encodeURIComponent(slug)}`,
    appleUrl: `https://maps.apple.com/?q=${encodeURIComponent(slug)}`,
  };
}
