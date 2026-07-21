"use client";

import { useMemo, useState } from "react";
import { locations } from "@/lib/locations";
import { ScheduleBoard } from "@/components/schedule/ScheduleBoard";

export default function ScheduleClient() {
  const [slug, setSlug] = useState("charlotte-nc");
  const location = useMemo(() => locations.find((l) => l.slug === slug), [slug]);

  return (
    <section className="container-shell pt-32 pb-24">
      <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">Schedule</p>
      <h1 className="mt-3 font-display text-[clamp(3rem,8vw,5.5rem)] leading-[0.9]">
        Real-time classes. Franchise-scale caching.
      </h1>
      <p className="mt-5 max-w-2xl text-[var(--muted)]">
        Demo Mindbody integration: per-location schedules with fresh TTL, stale-while-revalidate,
        request coalescing, and token-bucket rate limiting — built for 60+ studios.
      </p>

      <label className="mt-10 block max-w-md">
        <span className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">Studio</span>
        <select
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          className="focus-ring mt-2 w-full border border-[var(--line)] bg-[var(--bg-elevated)] px-4 py-3"
        >
          {locations.map((l) => (
            <option key={l.slug} value={l.slug}>
              {l.city}, {l.stateAbbr}
            </option>
          ))}
        </select>
      </label>

      <p className="mt-3 text-sm text-[var(--muted)]">Viewing {location?.name ?? "studio"}</p>

      <div className="mt-12">
        <ScheduleBoard locationSlug={slug} />
      </div>
    </section>
  );
}
