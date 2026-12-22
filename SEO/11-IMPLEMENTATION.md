# 11 — Implementation Manifest and Deployment Checklist

## Files added

| File | Purpose |
| --- | --- |
| `src/lib/seo.ts` | Site URL helper, metadata builder, JSON-LD schema builders (Organization, WebSite, SoftwareApplication, FAQPage, BreadcrumbList, WebPage, BlogPosting). |
| `src/components/seo/json-ld.tsx` | Safe inline JSON-LD script renderer. |
| `src/lib/landing-pages.ts` | Content data for four commercial landing pages. |
| `src/components/marketing/landing-page.tsx` | Shared landing page template (hero, preview, problems, workflow, features, requirements, audience, FAQ, related, CTA). |
| `src/lib/blog.ts` | Blog post data (5 articles), types, lookup and date formatter. |
| `src/components/marketing/blog-card.tsx` | Shared blog listing card. |
| `src/app/shopify-review-collection/page.tsx` | Shopify review collection landing route + metadata. |
| `src/app/whatsapp-review-collection/page.tsx` | WhatsApp review collection landing route + metadata. |
| `src/app/ugc-collection-platform/page.tsx` | UGC collection landing route + metadata. |
| `src/app/solutions/beauty-skincare/page.tsx` | Beauty/skincare landing route + metadata. |
| `src/app/blog/page.tsx` | Blog hub with Blog/Breadcrumb schema. |
| `src/app/blog/[slug]/page.tsx` | Static-param article template with BlogPosting/Breadcrumb/FAQ schema. |
| `scripts/seo-check.mjs` | Automated SEO crawl/validation script. |
| `SEO/01-PRODUCT-UNDERSTANDING.md` … `SEO/12-FINAL-VALIDATION.md` | Strategy, audit, implementation and validation documentation. |
| `SEO_PRODUCT_TRUTH.md` | Single-source claim guardrails and verified product facts. |

## Files modified

| File | Change |
| --- | --- |
| `src/lib/content.ts` | Production URL default with env override; parent brand; updated navigation and footer links to real routes; pre-launch description. |
| `src/app/layout.tsx` | Updated default metadata/OG/Twitter; optional verification meta env vars. |
| `src/app/page.tsx` | Home metadata on production host; JSON-LD schemas; existing commented sections preserved as-is. |
| `src/app/sitemap.ts` | Dynamic 13-URL sitemap on production origin; includes landing/blog; excludes login/API; aligned lastmod dates. |
| `src/app/robots.ts` | Production sitemap/host; disallow `/api/`, `/login`, `/login/`. |
| `src/app/privacy/page.tsx` | Domain reference, parent brand wording, unique metadata/OG, WebPage/Breadcrumb schema, updated date. |
| `src/app/terms/page.tsx` | Same legal/domain/schema updates. |
| `src/components/marketing/site-header.tsx` | Link helper handles both hash links (home-relative) and real route paths. |
| `src/components/marketing/site-footer.tsx` | Pre-launch wording, parent brand/NEXORA identity, links driven by updated `footerLinks`. |
| `src/components/marketing/hero.tsx` | Planned-workflow wording; added early-access status pill. |
| `src/components/marketing/how-it-works-section.tsx` | Step copy changed to designed/planned wording; intro updated. |
| `src/components/marketing/whatsapp-section.tsx` | Planned-workflow wording; fixed dead `#shopify` link → `/shopify-review-collection`. |
| `src/components/marketing/product-showcase-section.tsx` | Planned wording; added internal links on feature cards. |
| `src/components/marketing/dashboard-section.tsx` | Planned wording. |
| `src/components/marketing/faq-section.tsx` | Exported FAQ data for schema; answers rewritten to distinguish pre-launch plans from existing functionality. |
| `package.json` | Added `seo:check` script. |

## Notes on untouched/preexisting work

- `next.config.ts` and the Product Hunt badge additions in `site-header.tsx`/`site-footer.tsx` were pre-existing uncommitted changes from earlier work; they were not authored in this SEO pass. Preserve them when committing unless intentionally reverting. Our edit to `site-header.tsx` is limited to making the link helper handle both hash and route hrefs; our footer edits cover pre-launch/parent-brand wording alongside the existing badge.
- `.env.local` (with `WAITLIST_WEBHOOK_URL`) is gitignored and was not modified.
- Waitlist API and waitlist form submission behavior were not changed. The SEO landing pages use the existing global waitlist dialog trigger (`#waitlist-form`), so CTA behavior matches the rest of the site.
- The previously commented-out homepage sections remain commented out.

## Environment variables

| Variable | Required? | Purpose |
| --- | --- | --- |
| `WAITLIST_WEBHOOK_URL` | Required for production waitlist submissions | Server-side Google Apps Script webhook. Already configured locally; set in Vercel. |
| `WAITLIST_WEBHOOK_TOKEN` | Optional | Shared token if `SHARED_SECRET` is set in Apps Script. |
| `NEXT_PUBLIC_SITE_URL` | Optional | Build-time canonical origin override. Defaults to `https://ugcflow.nexoraagent.online`. Use only for an intentional domain migration; set in Vercel and redeploy. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Optional | Emits Google verification meta tag when DNS verification is not used. Set in Vercel and redeploy. |
| `NEXT_PUBLIC_BING_SITE_VERIFICATION` | Optional | Emits `msvalidate.01` verification meta tag. |

Do not commit `.env.local` or webhook secrets.

## Commands run

```bash
npm run lint
npx tsc --noEmit
npm run build
# production build served locally on port 3100:
npm run start -- -p 3100
npm run seo:check
```

All passed with 0 errors and 0 warnings at the time of writing; details in `SEO/12-FINAL-VALIDATION.md`.

## Deployment checklist

1. Review `git diff` and include the intended SEO files and the pre-existing `next.config.ts` change (if desired).
2. Confirm Vercel environment has `WAITLIST_WEBHOOK_URL` and any optional verification/site URL variables.
3. Deploy to production.
4. Verify live:
   - `https://ugcflow.nexoraagent.online/robots.txt` shows the production sitemap/host and disallows `/api/` and `/login`.
   - `https://ugcflow.nexoraagent.online/sitemap.xml` lists 13 URLs on the production origin.
   - `/`, four landing pages, `/blog`, five articles, `/privacy`, `/terms` return 200 with production canonicals in page source.
   - `/login` is 200 with `noindex`; unknown path is 404.
   - Waitlist modal opens from header, hero, landing CTAs, blog CTAs and footer; submit a test entry only if appropriate for the live sheet.
   - Run `SEO_BASE_URL=https://ugcflow.nexoraagent.online npm run seo:check` against live (read-only GETs; waitlist API is not called).
5. Verify rich results with Google Rich Results Test / Schema Markup Validator after deploy.
6. Run PageSpeed Insights mobile/desktop for home, one landing page and one article; record results in `SEO/09-PERFORMANCE.md`.
7. Set up Search Console/Bing Webmaster per `SEO/10-MEASUREMENT.md`; submit sitemap; request indexing for priority pages.
8. If `ugcflow.in` has been indexed or linked, set 301 redirects to the production host and change-of-address as described in `SEO/08-TECHNICAL-SEO.md`.
