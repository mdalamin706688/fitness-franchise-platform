"use client";

import { useMemo, useState } from "react";
import { locations } from "@/lib/locations";
import { pricingTiers } from "@/lib/pricing";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function MembershipPricingTable() {
  const [slug, setSlug] = useState(locations[0]?.slug ?? "");

  const location = useMemo(() => locations.find((l) => l.slug === slug), [slug]);
  const tiers = useMemo(
    () => pricingTiers.filter((t) => location?.pricingTier.includes(t.id)),
    [location]
  );

  return (
    <div>
      <label className="block max-w-md">
        <span className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
          Assign studio (HQ dropdown)
        </span>
        <select
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          className="focus-ring mt-2 w-full border border-[var(--line)] bg-[var(--bg-elevated)] px-4 py-3 text-[var(--text)]"
        >
          {locations.map((l) => (
            <option key={l.slug} value={l.slug}>
              {l.city}, {l.stateAbbr}
            </option>
          ))}
        </select>
      </label>

      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {tiers.map((tier) => (
          <article
            key={tier.id}
            className={cn(
              "border border-[var(--line)] p-8",
              tier.highlighted && "border-[var(--accent)]"
            )}
          >
            <h3 className="font-display text-4xl">{tier.name}</h3>
            <p className="mt-2 text-sm text-[var(--muted)]">{tier.tagline}</p>
            <p className="mt-6 font-display text-5xl text-[var(--accent)]">
              From ${tier.priceFrom}
              <span className="text-lg text-[var(--muted)]">/mo</span>
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
              {tier.sessions} · {location?.city}
            </p>
            <ul className="mt-6 space-y-2">
              {tier.features.map((f) => (
                <li key={f} className="text-sm text-[var(--muted)]">
                  — {f}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button href={`/intro-offer?location=${slug}&tier=${tier.id}`} className="w-full">
                Start at {location?.city}
              </Button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
