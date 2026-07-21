import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "My ISI® Coaches App",
  description:
    "The My ISI® Coaches App — programming, booking, and progress tracking for members and coaches.",
};

const FEATURES = [
  "Book and manage classes from your phone",
  "See coach notes and session focus",
  "Track attendance and milestones",
  "Studio announcements and promo banners",
];

export default function CoachesAppPage() {
  return (
    <>
      <section className="relative min-h-[70svh] overflow-hidden grain">
        <Image
          src="https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=2200&q=80"
          alt="Athlete checking training progress"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 hero-scrim" />
        <div className="relative container-shell flex min-h-[70svh] flex-col justify-end pb-16 pt-36">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
            My ISI® Coaches App
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-[clamp(3rem,8vw,6rem)] leading-[0.88]">
            Your coach in your pocket.
          </h1>
          <p className="mt-4 max-w-xl text-[var(--muted)]">
            Members book. Coaches cue. HQ stays aligned — one app layer across the franchise network.
          </p>
        </div>
      </section>

      <section className="container-shell py-20">
        <ul className="grid gap-4 md:grid-cols-2">
          {FEATURES.map((f) => (
            <li key={f} className="border border-[var(--line)] p-6 text-[var(--muted)]">
              — {f}
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/intro-offer">Become a member</Button>
          <Button href="/locations" variant="secondary">
            Find a studio first
          </Button>
        </div>
      </section>
    </>
  );
}
