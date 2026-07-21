import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getLocationBySlug, locations } from "@/lib/locations";
import { pricingTiers } from "@/lib/pricing";
import { ScheduleBoard } from "@/components/schedule/ScheduleBoard";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { formatPhone } from "@/lib/utils";
import { SITE } from "@/lib/site";
import { getListingForLocation } from "@/lib/cms";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);
  if (!loc) return { title: "Location" };
  return {
    title: `${loc.name} | ${loc.city}, ${loc.stateAbbr}`,
    description: `${loc.name} — boutique strength & conditioning in ${loc.city}, ${loc.state}. ${loc.introOffer}. Book classes live.`,
  };
}

export default async function LocationDetailPage({ params }: Props) {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);
  if (!loc) notFound();

  const tiers = pricingTiers.filter((t) => loc.pricingTier.includes(t.id));
  const listing = getListingForLocation(loc.slug);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HealthClub",
          name: loc.name,
          address: {
            "@type": "PostalAddress",
            streetAddress: loc.address,
            addressLocality: loc.city,
            addressRegion: loc.stateAbbr,
            postalCode: loc.zip,
            addressCountry: "US",
          },
          telephone: formatPhone(loc.phone),
          url: `${SITE.url}/locations/${loc.slug}`,
          geo: { "@type": "GeoCoordinates", latitude: loc.lat, longitude: loc.lng },
        }}
      />

      <section className="relative min-h-[70svh] overflow-hidden grain">
        <Image
          src={loc.heroImage}
          alt={`${loc.name} training floor`}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 hero-scrim" />
        <div className="relative container-shell flex min-h-[70svh] flex-col justify-end pb-16 pt-36">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
            {loc.city}, {loc.stateAbbr}
          </p>
          <h1 className="mt-3 font-display text-[clamp(3rem,10vw,7rem)] leading-[0.88]">
            {loc.name}
          </h1>
          <p className="mt-4 max-w-lg text-[var(--muted)]">
            {loc.address}, {loc.city}, {loc.stateAbbr} {loc.zip} · Studio lead {loc.manager}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={`/intro-offer?location=${loc.slug}`}>Claim {loc.introOffer}</Button>
            <Button href="#schedule" variant="secondary">
              View schedule
            </Button>
          </div>
        </div>
      </section>

      <section className="container-shell py-20 grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h2 className="font-display text-4xl">Studio details</h2>
          <dl className="mt-6 space-y-4 text-sm">
            <div>
              <dt className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">Hours</dt>
              <dd className="mt-1 text-[var(--text)]">{loc.hours}</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">Phone</dt>
              <dd className="mt-1">
                <a className="focus-ring hover:text-[var(--accent)]" href={`tel:+1${loc.phone}`}>
                  {formatPhone(loc.phone)}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">Email</dt>
              <dd className="mt-1">
                <a className="focus-ring hover:text-[var(--accent)]" href={`mailto:${loc.email}`}>
                  {loc.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">Open since</dt>
              <dd className="mt-1">{loc.openYear}</dd>
            </div>
          </dl>
          <ul className="mt-8 flex flex-wrap gap-2">
            {loc.amenities.map((a) => (
              <li
                key={a}
                className="border border-[var(--line)] px-3 py-1.5 text-[11px] uppercase tracking-[0.12em] text-[var(--muted)]"
              >
                {a}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src={loc.studioImage}
            alt={`${loc.city} studio interior`}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 40vw"
          />
        </div>
      </section>

      <section className="bg-[var(--bg-elevated)] py-20">
        <div className="container-shell">
          <h2 className="font-display text-4xl">Membership at this studio</h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            HQ tier table · location dropdown assignment
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {tiers.map((tier) => (
              <article key={tier.id} className="border border-[var(--line)] bg-[var(--bg)] p-6">
                <h3 className="font-display text-3xl">{tier.name}</h3>
                <p className="mt-2 font-display text-4xl text-[var(--accent)]">
                  From ${tier.priceFrom}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
                  {tier.sessions}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="schedule" className="container-shell py-20 scroll-mt-28">
        <ScheduleBoard locationSlug={loc.slug} />
      </section>

      <section className="bg-[var(--bg-elevated)] py-16">
        <div className="container-shell">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
            Local listings sync
          </p>
          <h2 className="mt-3 font-display text-4xl">Yext / BrightLocal compatible</h2>
          <dl className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 text-sm">
            <div>
              <dt className="text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">Provider</dt>
              <dd className="mt-1 capitalize">{listing.provider}</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">Listing ID</dt>
              <dd className="mt-1 font-mono text-xs">{listing.listingId}</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">Sync status</dt>
              <dd
                className={`mt-1 uppercase tracking-[0.12em] text-[11px] ${
                  listing.syncStatus === "synced" ? "text-[var(--success)]" : "text-[var(--accent)]"
                }`}
              >
                {listing.syncStatus}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">Last synced</dt>
              <dd className="mt-1">{new Date(listing.lastSyncedAt).toLocaleString()}</dd>
            </div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            {listing.googleUrl && (
              <a className="focus-ring text-[var(--accent)] underline underline-offset-4" href={listing.googleUrl} target="_blank" rel="noreferrer">
                Google Business
              </a>
            )}
            {listing.appleUrl && (
              <a className="focus-ring text-[var(--accent)] underline underline-offset-4" href={listing.appleUrl} target="_blank" rel="noreferrer">
                Apple Maps
              </a>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
