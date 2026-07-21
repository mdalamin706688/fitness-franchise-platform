import { pricingTiers } from "@/lib/pricing";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function MembershipTeaser() {
  return (
    <section className="container-shell py-24 md:py-32">
      <div className="max-w-2xl">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">Membership</p>
        <h2 className="mt-3 font-display text-[clamp(2.4rem,5vw,4rem)] leading-[0.92]">
          HQ pricing tiers. Local assignment.
        </h2>
        <p className="mt-4 text-[var(--muted)]">
          National tier table managed at headquarters — each studio dropdown-assigns which plans
          appear on its location page.
        </p>
      </div>

      <div className="mt-12 grid gap-4 lg:grid-cols-3">
        {pricingTiers.map((tier) => (
          <article
            key={tier.id}
            className={cn(
              "border border-[var(--line)] p-8",
              tier.highlighted && "border-[var(--accent)] bg-[var(--bg-elevated)]"
            )}
          >
            {tier.highlighted && (
              <p className="mb-4 text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
                Most chosen
              </p>
            )}
            <h3 className="font-display text-4xl">{tier.name}</h3>
            <p className="mt-2 text-sm text-[var(--muted)]">{tier.tagline}</p>
            <p className="mt-6 font-display text-5xl text-[var(--accent)]">
              From ${tier.priceFrom}
              <span className="text-lg text-[var(--muted)]">/mo</span>
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
              {tier.sessions}
            </p>
            <ul className="mt-6 space-y-2">
              {tier.features.map((f) => (
                <li key={f} className="text-sm text-[var(--muted)]">
                  — {f}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="mt-10">
        <Button href="/membership">Compare memberships</Button>
      </div>
    </section>
  );
}
