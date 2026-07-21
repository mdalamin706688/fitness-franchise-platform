export type PricingTier = "foundations" | "elevate" | "unlimited";

export type PricingTierPlan = {
  id: PricingTier;
  name: string;
  tagline: string;
  sessions: string;
  priceFrom: number;
  features: string[];
  highlighted?: boolean;
};

export const pricingTiers: PricingTierPlan[] = [
  {
    id: "foundations",
    name: "Foundations",
    tagline: "Build the base. Show up consistently.",
    sessions: "8 sessions / month",
    priceFrom: 149,
    features: [
      "Coach-led small groups",
      "Movement assessment",
      "App workout logging",
      "Member community access",
    ],
  },
  {
    id: "elevate",
    name: "Elevate",
    tagline: "The standard membership for serious progress.",
    sessions: "12 sessions / month",
    priceFrom: 199,
    highlighted: true,
    features: [
      "Everything in Foundations",
      "Priority class booking",
      "Monthly progress check-in",
      "Guest pass each quarter",
      "Recovery zone access",
    ],
  },
  {
    id: "unlimited",
    name: "Unlimited",
    tagline: "Train without ceilings.",
    sessions: "Unlimited sessions",
    priceFrom: 279,
    features: [
      "Everything in Elevate",
      "Unlimited class booking",
      "Open gym window access",
      "2 guest passes / month",
      "Apparel discount",
    ],
  },
];

export function getTierById(id: string) {
  return pricingTiers.find((t) => t.id === id);
}
