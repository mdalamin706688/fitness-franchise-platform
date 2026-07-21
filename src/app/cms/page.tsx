import type { Metadata } from "next";
import Link from "next/link";
import { cmsHeroBanners, cmsLandings, cmsPromos } from "@/lib/cms";

export const metadata: Metadata = {
  title: "CMS Control",
  description: "HQ content control — hero banners, promos, and promotional landing pages.",
  robots: { index: false, follow: false },
};

export default function CmsControlPage() {
  return (
    <section className="container-shell pt-32 pb-24">
      <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">Headless CMS</p>
      <h1 className="mt-3 font-display text-[clamp(2.8rem,7vw,5rem)] leading-[0.9]">
        HQ content control
      </h1>
      <p className="mt-4 max-w-2xl text-[var(--muted)]">
        Production recommendation: <strong className="text-[var(--text)]">Sanity</strong> for
        structured location templates, scheduled heroes, promo banners, and landing-page builder —
        with preview on Vercel. This screen mirrors the CMS collections.
      </p>

      <div className="mt-14 space-y-12">
        <section>
          <h2 className="font-display text-3xl">Scheduled hero banners</h2>
          <ul className="mt-4 divide-y divide-[var(--line)] border border-[var(--line)]">
            {cmsHeroBanners.map((b) => (
              <li key={b.id} className="flex flex-col gap-2 p-5 md:flex-row md:justify-between">
                <div>
                  <p className="font-display text-2xl">{b.id}</p>
                  <p className="text-sm text-[var(--muted)] whitespace-pre-line">{b.headline}</p>
                </div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                  {b.publishAt.slice(0, 10)} → {b.unpublishAt.slice(0, 10)} ·{" "}
                  {b.active ? "Active window" : "Off"}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-display text-3xl">Promo strip</h2>
          <ul className="mt-4 divide-y divide-[var(--line)] border border-[var(--line)]">
            {cmsPromos.map((p) => (
              <li key={p.id} className="p-5">
                <p className="font-display text-2xl">{p.message}</p>
                <p className="mt-2 text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                  {p.publishAt.slice(0, 10)} → {p.unpublishAt.slice(0, 10)}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-display text-3xl">Promotional landing pages</h2>
          <ul className="mt-4 divide-y divide-[var(--line)] border border-[var(--line)]">
            {cmsLandings.map((l) => (
              <li key={l.slug} className="flex flex-col gap-3 p-5 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="font-display text-2xl">{l.title}</p>
                  <p className="text-sm text-[var(--muted)]">{l.headline}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={
                      l.published
                        ? "text-[11px] uppercase tracking-[0.14em] text-[var(--success)]"
                        : "text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]"
                    }
                  >
                    {l.published ? "Published" : "Draft"}
                  </span>
                  {l.published && (
                    <Link
                      href={`/lp/${l.slug}`}
                      className="focus-ring text-[12px] uppercase tracking-[0.14em] text-[var(--accent)] underline underline-offset-4"
                    >
                      Open landing
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
