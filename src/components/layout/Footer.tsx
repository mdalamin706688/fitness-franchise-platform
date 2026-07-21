import Link from "next/link";
import { SITE } from "@/lib/site";

const FOOTER_LINKS = [
  {
    title: "Train",
    links: [
      { href: "/locations", label: "Locations" },
      { href: "/membership", label: "Membership" },
      { href: "/schedule", label: "Class schedule" },
      { href: "/intro-offer", label: "Intro offer" },
      { href: "/lp/summer-unlock", label: "Summer Unlock landing" },
    ],
  },
  {
    title: "Brand",
    links: [
      { href: "/method", label: "The Method" },
      { href: "/coaches-app", label: "My ISI® Coaches App" },
      { href: "/hsa-fsa", label: "HSA / FSA" },
      { href: "/blog", label: "Journal" },
    ],
  },
  {
    title: "Business",
    links: [
      { href: "/franchise", label: "Franchise development" },
      { href: "/cms", label: "CMS control (HQ)" },
      { href: "/api/mindbody/health", label: "Mindbody health" },
      { href: "/llms.txt", label: "llms.txt" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--bg-elevated)] mt-24">
      <div className="container-shell py-16 grid gap-12 md:grid-cols-[1.2fr_2fr]">
        <div>
          <p className="font-display text-5xl text-[var(--text)]">ISI®</p>
          <p className="mt-4 max-w-sm text-[var(--muted)]">{SITE.tagline}</p>
          <p className="mt-6 text-sm text-[var(--muted)]">
            {SITE.locationsCount}+ open locations · {SITE.territories} territories awarded ·{" "}
            {SITE.membersCount} active members
          </p>
          <p className="mt-4 text-sm text-[var(--muted)]">
            <a className="hover:text-[var(--accent)] focus-ring" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
            {" · "}
            <a className="hover:text-[var(--accent)] focus-ring" href={`tel:${SITE.phone.replace(/\D/g, "")}`}>
              {SITE.phone}
            </a>
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          {FOOTER_LINKS.map((col) => (
            <div key={col.title}>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--accent)] mb-4">
                {col.title}
              </p>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="focus-ring text-sm text-[var(--muted)] hover:text-[var(--text)] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-[var(--line)]">
        <div className="container-shell py-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-[var(--muted)]">
          <p>
            © {new Date().getFullYear()} {SITE.name}. Next.js · Vercel · Sanity-ready CMS · Mindbody ·
            Cloudflare DNS.
          </p>
          <p className="uppercase tracking-[0.14em]">WCAG-minded · Schema · GEO / llms.txt</p>
        </div>
      </div>
    </footer>
  );
}
