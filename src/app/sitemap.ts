import type { MetadataRoute } from "next";
import { locations } from "@/lib/locations";
import { blogPosts } from "@/lib/blog";
import { getPublishedLandings } from "@/lib/cms";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/locations",
    "/membership",
    "/schedule",
    "/franchise",
    "/intro-offer",
    "/method",
    "/hsa-fsa",
    "/coaches-app",
    "/blog",
    "/cms",
  ].map((path) => ({
    url: `${SITE.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const locationRoutes = locations.map((l) => ({
    url: `${SITE.url}/locations/${l.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const blogRoutes = blogPosts.map((p) => ({
    url: `${SITE.url}/blog/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const landingRoutes = getPublishedLandings().map((l) => ({
    url: `${SITE.url}/lp/${l.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...locationRoutes, ...blogRoutes, ...landingRoutes];
}
