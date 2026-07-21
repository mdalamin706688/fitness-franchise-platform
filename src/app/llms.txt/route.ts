import { NextResponse } from "next/server";
import { SITE } from "@/lib/site";

export function GET() {
  const body = `# ${SITE.name}

> ${SITE.tagline}

${SITE.description}

## Site purpose
National franchise marketing site with templated location pages, membership education,
franchise development lead capture, Mindbody scheduling/booking, and CMS-managed promotions.

## Key pages
- / — Brand home (CMS-scheduled hero)
- /locations — Studio directory (${SITE.locationsCount})
- /locations/{slug} — Local landing + schedule + membership + listings sync
- /membership — HQ pricing tiers with location assignment
- /schedule — Live Mindbody schedule (sandbox/production)
- /franchise — Franchise development + GHL webhook leads
- /intro-offer — Intro purchase + ESP capture
- /lp/{slug} — CMS promotional landing pages
- /cms — HQ content control (heroes, promos, landings)
- /method — Training methodology
- /hsa-fsa — HSA/FSA education
- /coaches-app — Member/coach app landing
- /blog — Editorial (Ghost → headless model)

## Integrations
- Headless CMS: ${SITE.cms}
- Mindbody API v6: schedules, booking, intro offers (rate-limited + cached)
- GoHighLevel: franchise lead webhooks with UTM pass-through
- ESP: popup + form capture
- Tracking: GA4, GTM, Meta Pixel, TikTok Pixel + consent
- Local listings: Yext / BrightLocal compatible sync metadata

## Contact
${SITE.email}
`;

  return new NextResponse(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
