export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readMinutes: number;
  image: string;
  content: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "why-small-group-strength-wins",
    title: "Why Small-Group Strength Beats Solo Gym Chaos",
    excerpt:
      "Coaching density, accountability, and programming that actually progresses — the franchise model that keeps members training for years.",
    category: "Training",
    author: "ISI HQ Performance",
    date: "2026-06-12",
    readMinutes: 5,
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1600&q=80",
    content: [
      "Most people don’t fail because they lack motivation. They fail because the environment never forces progressive overload with coaching eyes on every rep.",
      "ISI® sessions cap intentional group size so coaches can cue, correct, and push — without turning into a crowded big-box class.",
      "Across 60+ locations, the same periodized templates adapt to local coaches while HQ protects the brand standard.",
    ],
  },
  {
    slug: "hsa-fsa-fitness-guide",
    title: "Using HSA / FSA for Boutique Fitness — What Members Ask Us",
    excerpt:
      "Eligibility varies by plan administrator. Here’s how we educate members without overpromising — and how studios stay compliant.",
    category: "Membership",
    author: "Member Experience",
    date: "2026-05-28",
    readMinutes: 6,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1600&q=80",
    content: [
      "HSA and FSA cards can sometimes be used for fitness when a physician letter of medical necessity is on file — but rules differ by administrator.",
      "Our education page walks members through documentation, receipts, and questions to ask their plan — never tax advice.",
      "Studios that explain this clearly convert more intro offers into long-term memberships.",
    ],
  },
  {
    slug: "franchise-territory-playbook",
    title: "Franchise Territory Playbook: Density Without Cannibalization",
    excerpt:
      "How ISI® awards territories, protects trade areas, and still scales to 100+ awarded markets.",
    category: "Franchise",
    author: "Franchise Development",
    date: "2026-05-04",
    readMinutes: 7,
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=80",
    content: [
      "Multi-unit operators win when lead routing, marketing creative, and ops playbooks are centralized — while local owners own community.",
      "Our GHL webhook stack tags UTM + territory ID so sales never fights over the same lead.",
      "Website location templates are the growth engine: SEO pages that HQ can publish in hours, not weeks.",
    ],
  },
  {
    slug: "mindbody-realtime-scheduling",
    title: "Real-Time Scheduling at Franchise Scale",
    excerpt:
      "How we keep class boards fresh across dozens of studios without burning Mindbody API quota.",
    category: "Product",
    author: "Engineering",
    date: "2026-04-18",
    readMinutes: 8,
    image: "https://images.unsplash.com/photo-1434682881908-b43d0467b798?auto=format&fit=crop&w=1600&q=80",
    content: [
      "Every location page doesn’t hit Mindbody on every request. We use short TTL caches, stale-while-revalidate, and request coalescing.",
      "Peak hours get warmer cache TTLs; overnight we refresh cold studios in the background.",
      "Booking and intro-offer purchase still go through authenticated Mindbody flows with webhook confirmation.",
    ],
  },
];

export function getPostBySlug(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}
