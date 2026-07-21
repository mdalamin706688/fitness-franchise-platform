import type { Metadata } from "next";
import { Suspense } from "react";
import { IntroOfferForm } from "@/components/intro/IntroOfferForm";

export const metadata: Metadata = {
  title: "Intro Offer",
  description: "Claim your ISI® intro week and start training with a coach-led small group.",
};

export default function IntroOfferPage() {
  return (
    <section className="container-shell pt-32 pb-24 max-w-3xl">
      <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">Intro offer</p>
      <h1 className="mt-3 font-display text-[clamp(2.8rem,7vw,5rem)] leading-[0.9]">
        Your first week. No soft start.
      </h1>
      <p className="mt-4 text-[var(--muted)]">
        Pick a studio, unlock intro pricing, and book your first sessions. ESP capture + Mindbody
        purchase flow — demoed end to end.
      </p>
      <div className="mt-10">
        <Suspense fallback={<p className="text-[var(--muted)]">Loading offer…</p>}>
          <IntroOfferForm />
        </Suspense>
      </div>
    </section>
  );
}
