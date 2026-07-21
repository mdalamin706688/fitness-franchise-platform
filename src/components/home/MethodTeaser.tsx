import Image from "next/image";
import { Button } from "@/components/ui/Button";

export function MethodTeaser() {
  return (
    <section className="container-shell py-24 md:py-32 grid gap-12 lg:grid-cols-2 lg:items-center">
      <div>
        <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">The Method</p>
        <h2 className="mt-3 font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.92] text-[var(--text)]">
          Strength that scales without going soft.
        </h2>
        <p className="mt-5 max-w-lg text-[var(--muted)]">
          Periodized programming from HQ. Coaches who see every rep. Rooms built for athletic
          output — not selfie lighting. One brand standard across every franchise floor.
        </p>
        <div className="mt-8">
          <Button href="/method" variant="secondary">
            Explore the method
          </Button>
        </div>
      </div>
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1400&q=80"
          alt="Member performing a barbell lift with coach nearby"
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </div>
    </section>
  );
}
