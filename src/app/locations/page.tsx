import type { Metadata } from "next";
import { locations } from "@/lib/locations";
import { LocationFinder } from "@/components/locations/LocationFinder";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Locations",
  description: `Find an ISI® Elite Training studio near you. ${locations.length}+ open locations across the United States.`,
};

export default function LocationsPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: `${SITE.name} Locations`,
          numberOfItems: locations.length,
          itemListElement: locations.slice(0, 20).map((l, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE.url}/locations/${l.slug}`,
            name: l.name,
          })),
        }}
      />
      <section className="container-shell pt-32 pb-20">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">Locations</p>
        <h1 className="mt-3 font-display text-[clamp(3rem,8vw,6rem)] leading-[0.9]">
          Find your floor.
        </h1>
        <p className="mt-4 max-w-xl text-[var(--muted)]">
          {locations.length} open studios. CMS-managed templates — HQ can add or remove a location
          page without a deploy sprint.
        </p>
        <div className="mt-12">
          <LocationFinder locations={locations} />
        </div>
      </section>
    </>
  );
}
