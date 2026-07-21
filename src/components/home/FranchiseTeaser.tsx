import Image from "next/image";
import { Button } from "@/components/ui/Button";

export function FranchiseTeaser() {
  return (
    <section className="relative overflow-hidden py-28 md:py-36">
      <Image
        src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=2200&q=80"
        alt="Modern strength training facility interior"
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-[rgba(7,7,8,0.78)]" />
      <div className="relative container-shell max-w-3xl">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">Franchise</p>
        <h2 className="mt-3 font-display text-[clamp(2.6rem,6vw,4.8rem)] leading-[0.9]">
          Own the standard in your market.
        </h2>
        <p className="mt-5 text-lg text-[var(--muted)]">
          100+ territories awarded. Lead routing through GoHighLevel. Marketing, Mindbody ops, and
          location SEO templates included.
        </p>
        <div className="mt-8">
          <Button href="/franchise">Explore franchise development</Button>
        </div>
      </div>
    </section>
  );
}
