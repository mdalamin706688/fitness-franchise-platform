import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getLandingBySlug, getPublishedLandings, cmsLandings } from "@/lib/cms";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return cmsLandings.filter((l) => l.published).map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getLandingBySlug(slug);
  if (!page || !page.published) return { title: "Landing" };
  return { title: page.seoTitle, description: page.seoDescription };
}

export default async function LandingPage({ params }: Props) {
  const { slug } = await params;
  const page = getLandingBySlug(slug);
  if (!page || !page.published) notFound();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: page.title,
          description: page.seoDescription,
          url: `${SITE.url}/lp/${page.slug}`,
        }}
      />
      <section className="relative min-h-[85svh] overflow-hidden grain">
        <Image src={page.heroImage} alt="" fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 hero-scrim" />
        <div className="relative container-shell flex min-h-[85svh] flex-col justify-end pb-16 pt-36">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">{page.eyebrow}</p>
          <h1 className="mt-3 max-w-4xl font-display text-[clamp(3rem,9vw,6rem)] leading-[0.88]">
            {page.headline}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-[var(--muted)]">{page.body}</p>
          {page.offerCode && (
            <p className="mt-4 text-[12px] uppercase tracking-[0.16em] text-[var(--accent)]">
              Offer code {page.offerCode}
            </p>
          )}
          <div className="mt-8">
            <Button href={page.ctaHref}>{page.ctaLabel}</Button>
          </div>
        </div>
      </section>
      <section className="container-shell py-12 text-sm text-[var(--muted)]">
        CMS promotional landing · {getPublishedLandings().length} published templates
      </section>
    </>
  );
}
