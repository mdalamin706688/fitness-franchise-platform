import Image from "next/image";
import { Button } from "@/components/ui/Button";

const STEPS = [
  {
    n: "01",
    title: "Find your floor",
    body: "64+ studios with local pages, live schedules, and intro offers.",
  },
  {
    n: "02",
    title: "Train with coaches",
    body: "Small groups. Progressive strength. Eyes on every working set.",
  },
  {
    n: "03",
    title: "Track the work",
    body: "Book in Mindbody. Progress in the My ISI® Coaches App.",
  },
];

export function HowItWorks() {
  return (
    <section className="container-shell py-24 md:py-32">
      <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">How it works</p>
      <h2 className="mt-3 max-w-2xl font-display text-[clamp(2.4rem,5vw,4rem)] leading-[0.92]">
        From first visit to lasting standard.
      </h2>
      <ol className="mt-12 grid gap-8 md:grid-cols-3">
        {STEPS.map((s) => (
          <li key={s.n} className="border-t border-[var(--line)] pt-6">
            <p className="font-display text-5xl text-[var(--accent)]">{s.n}</p>
            <h3 className="mt-3 font-display text-3xl">{s.title}</h3>
            <p className="mt-3 text-[var(--muted)]">{s.body}</p>
          </li>
        ))}
      </ol>
      <div className="mt-12">
        <Button href="/intro-offer">Start your intro week</Button>
      </div>
    </section>
  );
}

export function ProofStrip() {
  return (
    <section className="border-y border-[var(--line)] bg-[var(--bg-elevated)] py-16">
      <div className="container-shell grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">Member proof</p>
          <blockquote className="mt-4 font-display text-[clamp(2rem,4vw,3.2rem)] leading-[1.05]">
            “I stopped guessing in the gym. Coaching density changed everything.”
          </blockquote>
          <p className="mt-5 text-sm text-[var(--muted)]">— Jordan M., Charlotte member · Elevate plan</p>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1600&q=80"
            alt="Member finishing a strength circuit"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </div>
    </section>
  );
}

export function PlatformStrip() {
  const items = [
    { label: "Mindbody", detail: "Schedules · booking · membership" },
    { label: "Headless CMS", detail: "Sanity-ready content model" },
    { label: "GoHighLevel", detail: "Franchise lead webhooks" },
    { label: "Yext / BrightLocal", detail: "Local listings sync" },
  ];
  return (
    <section className="container-shell py-20">
      <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">Platform</p>
      <h2 className="mt-3 font-display text-[clamp(2.2rem,4vw,3.5rem)] leading-[0.92]">
        Built for franchise ops — not a brochure site.
      </h2>
      <ul className="mt-10 grid gap-px bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <li key={item.label} className="bg-[var(--bg)] p-6">
            <p className="font-display text-2xl">{item.label}</p>
            <p className="mt-2 text-sm text-[var(--muted)]">{item.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
