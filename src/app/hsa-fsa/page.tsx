import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "HSA / FSA Education",
  description:
    "Learn how HSA and FSA funds may apply to boutique fitness. Educational guidance — not tax advice.",
};

export default function HsaFsaPage() {
  return (
    <section className="container-shell pt-32 pb-24 max-w-3xl">
      <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">Benefits</p>
      <h1 className="mt-3 font-display text-[clamp(2.8rem,7vw,5rem)] leading-[0.9]">
        HSA / FSA education for members.
      </h1>
      <p className="mt-5 text-[var(--muted)]">
        Some health savings and flexible spending administrators allow fitness expenses with a
        letter of medical necessity. Rules vary — this page educates, it does not advise.
      </p>

      <div className="mt-12 space-y-8">
        <article className="border border-[var(--line)] p-7">
          <h2 className="font-display text-3xl">What members should ask</h2>
          <ul className="mt-4 space-y-2 text-[var(--muted)]">
            <li>— Does my administrator require a physician letter?</li>
            <li>— Which fitness expenses are eligible under my plan?</li>
            <li>— What receipt detail is required for reimbursement?</li>
          </ul>
        </article>
        <article className="border border-[var(--line)] p-7">
          <h2 className="font-display text-3xl">How ISI® helps</h2>
          <p className="mt-3 text-[var(--muted)]">
            Studios can provide itemized receipts and membership documentation. We never guarantee
            reimbursement — we help members gather what administrators typically request.
          </p>
        </article>
      </div>

      <div className="mt-10">
        <Button href="/intro-offer">Talk to a studio about membership</Button>
      </div>
    </section>
  );
}
