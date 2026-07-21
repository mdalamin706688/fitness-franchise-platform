# ISI® Elite Training — Production-grade franchise demo

Next.js 15 App Router site covering the national franchise SOW for proposal / portfolio use.

## Deploy (GitHub Actions → GitHub Pages)

Pure GitHub hosting — no Vercel required.

1. Push to `main`
2. Repo **Settings → Pages → Build and deployment → Source: GitHub Actions**
3. Workflow: `.github/workflows/deploy-pages.yml`
4. Live URL after deploy:
   `https://mdalamin706688.github.io/fitness-franchise-platform/`

Note: GitHub Pages is static. API routes work in local `npm run dev`; on Pages, schedule/forms use client fallbacks. For full Mindbody/GHL APIs in production, use Node hosting (Vercel/etc).

## Run locally

```bash
./start-local.sh
```

## SOW coverage

| Requirement | Implementation |
|---|---|
| Headless CMS | Sanity-ready model in `src/lib/cms.ts` + HQ UI `/cms` |
| Scheduled heroes / promos | CMS publish windows |
| Promo landing builder | `/lp/[slug]` + CMS drafts/published |
| 64 location templates | `/locations/[slug]` |
| HQ pricing + location assign | `/membership` |
| Mindbody schedules | `src/lib/mindbody.ts` + sandbox API key (Node) |
| Booking / intro / ESP | Forms + `/api/leads/*` (Node) / static fallbacks |
| GHL franchise leads | `/api/leads/franchise` (+ `GHL_WEBHOOK_URL`) |
| GA4 / GTM / Meta / TikTok | `TrackingProvider` + consent |
| UTM pass-through | Middleware cookies → all forms (Node) |
| AI chatbot lead routing | Chat widget → `/api/leads/chat` |
| Yext / BrightLocal | Listing sync panel on location pages |
| SEO / GEO | JSON-LD, sitemap, robots, `/llms.txt` |
| HSA/FSA · Coaches App · Blog | Dedicated routes |

## Env

Copy `.env.example` → `.env.local`. Never commit API keys.
