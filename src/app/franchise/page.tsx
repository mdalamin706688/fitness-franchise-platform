import type { Metadata } from "next";
import Image from "next/image";
import { FranchiseLeadForm } from "@/components/franchise/FranchiseLeadForm";

export const metadata: Metadata = {
  title: "Franchise Development",
  description:
    "Own an ISI® Elite Training franchise. Territory support, marketing systems, Mindbody ops, and GHL lead routing.",
};

const PILLARS = [
  {
    title: "Protected territories",
    body: "Trade-area logic that scales density without cannibalizing sister studios.",
  },
  {
    title: "Turnkey digital stack",
    body: "National site templates, Mindbody booking, GA4/GTM/Meta CAPI, and ESP capture.",
  },
  {
    title: "GHL lead routing",
    body: "Webhook-tagged franchise inquiries with UTM + market preference for sales speed.",
  },
];

export default function FranchisePage() {
  return (
    <>
      <section className="relative min-h-[75svh] overflow-hidden grain">
        <Image
          src="https://images.unsplash.com/photo-1558611848-73f7eb4001a1?auto=format&fit=crop&w=2200&q=80"
          alt="Franchise studio opportunity"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 hero-scrim" />
        <div className="relative container-shell flex min-h-[75svh] flex-col justify-end pb-16 pt-36">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
            Franchise development
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-[clamp(3rem,9vw,6.5rem)] leading-[0.88]">
            Build a brand people train for — then own the market.
          </h1>
          <p className="mt-5 max-w-xl text-[var(--muted)]">
            100+ territories awarded. Operators get the playbook, the tech, and a national brand
            that already converts online.
          </p>
        </div>
      </section>

      <section id="territories" className="container-shell py-20 grid gap-6 md:grid-cols-3">
        {PILLARS.map((p) => (
          <article key={p.title} className="border border-[var(--line)] p-7">
            <h2 className="font-display text-3xl">{p.title}</h2>
            <p className="mt-3 text-sm text-[var(--muted)]">{p.body}</p>
          </article>
        ))}
      </section>

      <section className="container-shell pb-24 max-w-3xl">
        <FranchiseLeadForm />
      </section>
    </>
  );
}
