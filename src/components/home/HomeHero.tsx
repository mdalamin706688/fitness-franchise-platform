import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { getActiveHeroBanner } from "@/lib/cms";

export function HomeHero() {
  const hero = getActiveHeroBanner();
  const [line1, line2] = hero.headline.split("\n");

  return (
    <section className="relative min-h-[100svh] overflow-hidden grain">
      <Image
        src={hero.image}
        alt="Athletes training under coach guidance in a performance studio"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 hero-scrim" />

      <div className="relative container-wide flex min-h-[100svh] flex-col justify-end pb-16 pt-36 md:pb-24">
        <p className="animate-rise font-display text-[clamp(4.5rem,16vw,11rem)] leading-[0.82] text-[var(--text)]">
          ISI®
        </p>
        <h1 className="animate-rise animate-rise-delay-1 mt-4 max-w-3xl font-display text-[clamp(2rem,5vw,3.75rem)] leading-[0.95] text-[var(--text)]">
          {line1}
          {line2 ? (
            <>
              <br />
              {line2}
            </>
          ) : null}
        </h1>
        <p className="animate-rise animate-rise-delay-2 mt-5 max-w-xl text-base md:text-lg text-[var(--muted)]">
          {hero.subhead}
        </p>
        <div className="animate-rise animate-rise-delay-3 mt-8 flex flex-wrap gap-3">
          <Button href={hero.ctaHref}>{hero.ctaLabel}</Button>
          <Button href="/locations" variant="secondary">
            Find your studio
          </Button>
        </div>
        <p className="mt-6 text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">
          CMS scheduled hero · {hero.id}
        </p>
      </div>
    </section>
  );
}
