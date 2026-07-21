"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import type { Location } from "@/lib/locations";

export function LocationFinder({ locations }: { locations: Location[] }) {
  const [query, setQuery] = useState("");

  const grouped = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = !q
      ? locations
      : locations.filter(
          (l) =>
            l.city.toLowerCase().includes(q) ||
            l.state.toLowerCase().includes(q) ||
            l.stateAbbr.toLowerCase().includes(q) ||
            l.zip.includes(q)
        );

    const map = new Map<string, Location[]>();
    for (const loc of filtered) {
      if (!map.has(loc.state)) map.set(loc.state, []);
      map.get(loc.state)!.push(loc);
    }
    return Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b));
  }, [locations, query]);

  const total = grouped.reduce((n, [, list]) => n + list.length, 0);

  return (
    <div>
      <label className="relative block max-w-xl">
        <span className="sr-only">Search locations</span>
        <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]" size={18} />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search city, state, or ZIP"
          className="focus-ring w-full border border-[var(--line)] bg-[var(--bg-elevated)] py-4 pl-12 pr-4 text-[var(--text)] placeholder:text-[var(--muted)]"
        />
      </label>
      <p className="mt-4 text-sm text-[var(--muted)]" aria-live="polite">
        Showing {total} studio{total === 1 ? "" : "s"}
      </p>

      <div className="mt-10 space-y-12">
        {grouped.map(([state, list]) => (
          <section key={state} aria-labelledby={`state-${state}`}>
            <h2 id={`state-${state}`} className="font-display text-3xl text-[var(--accent)]">
              {state}
            </h2>
            <ul className="mt-4 grid gap-px bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
              {list.map((loc) => (
                <li key={loc.slug} className="bg-[var(--bg)]">
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="focus-ring group block p-6 hover:bg-[var(--bg-soft)] transition-colors"
                  >
                    <p className="font-display text-3xl group-hover:text-[var(--accent)] transition-colors">
                      {loc.city}
                    </p>
                    <p className="mt-2 text-sm text-[var(--muted)]">
                      {loc.address}, {loc.city}, {loc.stateAbbr} {loc.zip}
                    </p>
                    <p className="mt-3 text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                      {loc.introOffer}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
        {grouped.length === 0 && (
          <p className="text-[var(--muted)]">No studios match that search. Try another city or ZIP.</p>
        )}
      </div>
    </div>
  );
}
