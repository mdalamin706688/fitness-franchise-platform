import Link from "next/link";
import { locations } from "@/lib/locations";
import { Button } from "@/components/ui/Button";

export function FeaturedLocations() {
  const featured = locations.slice(0, 6);

  return (
    <section className="bg-[var(--bg-elevated)] py-24 md:py-32">
      <div className="container-shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">Studios</p>
            <h2 className="mt-3 font-display text-[clamp(2.4rem,5vw,4rem)] leading-[0.92]">
              60+ floors. One standard.
            </h2>
          </div>
          <Button href="/locations" variant="secondary">
            View all locations
          </Button>
        </div>

        <ul className="mt-12 grid gap-px bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((loc) => (
            <li key={loc.slug} className="bg-[var(--bg-elevated)]">
              <Link
                href={`/locations/${loc.slug}`}
                className="focus-ring group block p-7 transition-colors hover:bg-[var(--bg-soft)]"
              >
                <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
                  {loc.stateAbbr}
                </p>
                <p className="mt-2 font-display text-4xl group-hover:text-[var(--accent)] transition-colors">
                  {loc.city}
                </p>
                <p className="mt-3 text-sm text-[var(--muted)]">
                  {loc.address} · {loc.introOffer}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
