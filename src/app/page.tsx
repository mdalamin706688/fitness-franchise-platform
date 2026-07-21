import { HomeHero } from "@/components/home/HomeHero";
import { MarqueeStats } from "@/components/home/MarqueeStats";
import { MethodTeaser } from "@/components/home/MethodTeaser";
import { FeaturedLocations } from "@/components/home/FeaturedLocations";
import { MembershipTeaser } from "@/components/home/MembershipTeaser";
import { FranchiseTeaser } from "@/components/home/FranchiseTeaser";
import { HowItWorks, ProofStrip, PlatformStrip } from "@/components/home/HomeSections";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            name: SITE.name,
            url: SITE.url,
            description: SITE.description,
            areaServed: "United States",
            sameAs: [],
          },
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: SITE.name,
            url: SITE.url,
            potentialAction: {
              "@type": "SearchAction",
              target: `${SITE.url}/locations?q={search_term_string}`,
              "query-input": "required name=search_term_string",
            },
          },
        ]}
      />
      <HomeHero />
      <MarqueeStats />
      <HowItWorks />
      <MethodTeaser />
      <ProofStrip />
      <FeaturedLocations />
      <MembershipTeaser />
      <PlatformStrip />
      <FranchiseTeaser />
    </>
  );
}
