import { SITE } from "@/lib/site";

const STATS = [
  { value: `${SITE.locationsCount}+`, label: "Open locations" },
  { value: SITE.territories, label: "Territories awarded" },
  { value: SITE.membersCount, label: "Active members" },
];

export function MarqueeStats() {
  const row = [...STATS, ...STATS, ...STATS, ...STATS];
  return (
    <section aria-label="National scale" className="border-y border-[var(--line)] bg-[var(--bg-elevated)] overflow-hidden">
      <div className="flex marquee-track w-max py-5">
        {row.map((s, i) => (
          <div key={i} className="flex items-baseline gap-3 px-10 whitespace-nowrap">
            <span className="font-display text-4xl text-[var(--accent)]">{s.value}</span>
            <span className="text-[12px] uppercase tracking-[0.18em] text-[var(--muted)]">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
