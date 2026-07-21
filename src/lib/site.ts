export const SITE = {
  name: "ISI® Elite Training",
  shortName: "ISI®",
  tagline: "Boutique strength. National standard.",
  description:
    "National boutique strength & conditioning franchise with 60+ locations. Coach-led small groups, real-time booking, and franchise opportunities across the United States.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  email: "hello@isielite.demo",
  phone: "(704) 555-0140",
  locationsCount: 64,
  membersCount: "12,000+",
  territories: "100+",
  cms: "Sanity (recommended)",
};

export const NAV = [
  { href: "/locations", label: "Locations" },
  { href: "/membership", label: "Membership" },
  { href: "/method", label: "The Method" },
  { href: "/schedule", label: "Schedule" },
  { href: "/franchise", label: "Franchise" },
  { href: "/blog", label: "Journal" },
];
