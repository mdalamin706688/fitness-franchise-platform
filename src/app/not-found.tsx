import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="container-shell flex min-h-[70svh] flex-col justify-center pt-32 pb-24">
      <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">404</p>
      <h1 className="mt-3 font-display text-6xl">Page not found</h1>
      <p className="mt-4 max-w-md text-[var(--muted)]">
        That route isn’t on the floor. Head home or find a studio.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button href="/">Back home</Button>
        <Button href="/locations" variant="secondary">
          Locations
        </Button>
      </div>
      <p className="mt-8 text-sm text-[var(--muted)]">
        Or <Link className="underline hover:text-[var(--accent)]" href="/franchise">explore franchise</Link>.
      </p>
    </section>
  );
}
