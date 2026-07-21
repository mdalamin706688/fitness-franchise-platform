import type { Metadata } from "next";
import { MembershipPricingTable } from "@/components/membership/MembershipPricingTable";

export const metadata: Metadata = {
  title: "Membership",
  description:
    "ISI® membership tiers — Foundations, Elevate, and Unlimited. HQ-managed pricing with location assignment.",
};

export default function MembershipPage() {
  return (
    <section className="container-shell pt-32 pb-24">
      <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">Membership</p>
      <h1 className="mt-3 max-w-3xl font-display text-[clamp(3rem,8vw,5.5rem)] leading-[0.9]">
        Train on a plan that matches your floor time.
      </h1>
      <p className="mt-5 max-w-2xl text-[var(--muted)]">
        Headquarters owns the national tier table. Each franchise location assigns which plans
        appear — keeping brand pricing coherent while allowing market flexibility.
      </p>
      <div className="mt-14">
        <MembershipPricingTable />
      </div>
    </section>
  );
}
