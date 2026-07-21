# ISI® Elite Training — Production-grade franchise demo

Next.js 15 App Router site covering the national franchise SOW for proposal / portfolio use.

## Run

```bash
./start-local.sh
# or
npm run dev
```

Open http://localhost:3000

## SOW coverage

| Requirement | Implementation |
|---|---|
| Headless CMS | Sanity-ready model in `src/lib/cms.ts` + HQ UI `/cms` |
| Scheduled heroes / promos | CMS publish windows |
| Promo landing builder | `/lp/[slug]` + CMS drafts/published |
| 64 location templates | `/locations/[slug]` |
| HQ pricing + location assign | `/membership` |
| Mindbody schedules | `src/lib/mindbody.ts` + sandbox API key |
| Booking / intro / ESP | Forms + `/api/leads/*` |
| GHL franchise leads | `/api/leads/franchise` (+ `GHL_WEBHOOK_URL`) |
| GA4 / GTM / Meta / TikTok | `TrackingProvider` + consent |
| UTM pass-through | Middleware cookies → all forms |
| AI chatbot lead routing | Chat widget → `/api/leads/chat` |
| Yext / BrightLocal | Listing sync panel on location pages |
| SEO / GEO | JSON-LD, sitemap, robots, `/llms.txt` |
| HSA/FSA · Coaches App · Blog | Dedicated routes |
| WCAG-minded | Skip link, focus rings, reduced motion, labels |

## Env

Copy `.env.example` → `.env.local`. Never commit API keys.

## Mindbody rate limiting (proposal answer)

See `src/lib/mindbody.ts`: 90s fresh TTL, 5m SWR, request coalescing, token-bucket (40/min), edge `Cache-Control`.
