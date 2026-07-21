import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "The Method",
  description:
    "The ISI® training method — coach-led small groups, periodized strength, and athletic conditioning.",
};

const STEPS = [
  {
    n: "01",
    title: "Assess",
    body: "Movement screen and goal mapping so programming starts from reality, not ego.",
  },
  {
    n: "02",
    title: "Load",
    body: "Progressive strength blocks with intentional density — coaches cue every working set.",
  },
  {
    n: "03",
    title: "Condition",
    body: "Engine work that supports strength, not random burn for burn’s sake.",
  },
  {
    n: "04",
    title: "Recover",
    body: "Mobility and reset sessions so members can train hard again tomorrow.",
  },
];

export default function MethodPage() {
  return (
    <>
      <section className="relative min-h-[70svh] overflow-hidden grain">
        <Image
          src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=2200&q=80"
          alt="Athletes in a coach-led conditioning session"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 hero-scrim" />
        <div className="relative container-shell flex min-h-[70svh] flex-col justify-end pb-16 pt-36">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">The Method</p>
          <h1 className="mt-3 max-w-4xl font-display text-[clamp(3rem,9vw,6.5rem)] leading-[0.88]">
            Programming with teeth. Coaching with eyes on.
          </h1>
        </div>
      </section>

      <section className="container-shell py-20 grid gap-6 md:grid-cols-2">
        {STEPS.map((s) => (
          <article key={s.n} className="border border-[var(--line)] p-8">
            <p className="font-display text-5xl text-[var(--accent)]">{s.n}</p>
            <h2 className="mt-3 font-display text-4xl">{s.title}</h2>
            <p className="mt-3 text-[var(--muted)]">{s.body}</p>
          </article>
        ))}
      </section>

      <section className="container-shell pb-24">
        <Button href="/intro-offer">Train the method — claim intro</Button>
      </section>
    </>
  );
}
