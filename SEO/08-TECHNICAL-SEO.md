# 08 — Technical SEO

## Summary of changes

| Area | Change | Files |
| --- | --- | --- |
| Production host | `site.url` now defaults to `https://ugcflow.nexoraagent.online` and accepts a build-time `NEXT_PUBLIC_SITE_URL` override. Legacy `https://ugcflow.in` removed from canonical/OG/robots/sitemap paths. | `src/lib/content.ts`, `src/lib/seo.ts` |
| Metadata system | Added `createMetadata` for unique absolute titles, meta descriptions, self-canonical, Open Graph (`en_IN`, image), Twitter large card and robots policy. | `src/lib/seo.ts` |
| Root metadata | Updated site title/description, author/publisher and optional search-engine verification meta from env. | `src/app/layout.tsx` |
| Homepage metadata | Unique title/description on production canonical; no inherited root OG URL mismatch. | `src/app/page.tsx` |
| Landing + blog metadata | Per-page metadata with article published/modified times for blog posts. | `src/app/**/page.tsx`, `src/app/blog/[slug]/page.tsx`, `src/lib/landing-pages.ts`, `src/lib/blog.ts` |
| Legal metadata | Privacy/terms now use `createMetadata`, fixing inherited root OG URL and adding schema. | `src/app/privacy/page.tsx`, `src/app/terms/page.tsx` |
| Sitemap | Rebuilt dynamically: 13 URLs including home, four landing pages, blog hub, five articles, privacy, terms. Excludes `/login` and API. | `src/app/sitemap.ts` |
| Robots | `Allow: /`; disallows `/api/`, `/login`, `/login/`; references `${site.url}/sitemap.xml`; `Host` set to production origin. | `src/app/robots.ts` |
| Login privacy | Kept 200 status with `noindex, follow`; added robots disallow and removed from sitemap. | `src/app/login/page.tsx`, `src/app/robots.ts` |
| Structured data | Added JSON-LD helpers and render component: Organization, WebSite, SoftwareApplication, FAQPage, WebPage, BreadcrumbList, Blog, BlogPosting. | `src/lib/seo.ts`, `src/components/seo/json-ld.tsx` |
| Internal links | Added real navigation/footer routes; fixed dead `#shopify` anchor; feature cards link to landing pages; landing/blog cross-links; breadcrumbs. | `src/lib/content.ts`, `src/components/marketing/site-header.tsx`, `site-footer.tsx`, `whatsapp-section.tsx`, `product-showcase-section.tsx`, new pages |
| Headings | New pages use a single H1 and logical H2/H3 sections. | New page templates |
| Validation script | Added `npm run seo:check` to crawl the built site's sitemap, metadata, schema, robots, links and hash anchors. | `scripts/seo-check.mjs`, `package.json` |

## Structured data map

| Page type | JSON-LD types | Notes |
| --- | --- | --- |
| Homepage | `Organization`, `WebSite`, `SoftwareApplication`, `FAQPage` | Organization references parent organization NEXORA; SoftwareApplication lists planned features only; no fake offers, ratings or reviews. FAQPage uses the visible FAQ data array. |
| Landing pages | `WebPage`, `BreadcrumbList`, `FAQPage` | WebPage references WebSite/SoftwareApplication; FAQ schema is generated from the same FAQ items rendered in accordions. |
| Blog hub | `Blog`, `BreadcrumbList` | Blog lists the five `BlogPosting` summaries. |
| Blog articles | `BlogPosting`, `BreadcrumbList`, `FAQPage` | Article `datePublished`/`dateModified` match visible dates; author/publisher reference the Organization `@id`; image is absolute local fallback. |
| Legal pages | `WebPage`, `BreadcrumbList` | WebPage canonical URL on production origin. |

No `AggregateRating`, `Review`, `Offer`, `PriceSpecification`, `Event` or `HowTo` markup was added because there are no verified ratings, customer reviews, prices, events or step-by-step tool procedures that meet current rich-result policies. FAQ markup is valid structured data, though Google may restrict FAQ rich results to certain site types; do not promise rich snippets.

## Indexation rules

| URL pattern | Indexable? | Canonical | In sitemap? | Robots |
| --- | --- | --- | --- | --- |
| `/`, landing pages, `/blog`, `/blog/*`, `/privacy`, `/terms` | Yes | Absolute self-canonical on `site.url` | Yes | `index, follow` |
| `/login` | No | none emitted | No | meta `noindex, follow`; robots disallow |
| `/api/*` | No | n/a | No | robots disallow |
| Unknown paths | n/a | n/a | No | HTTP 404 |

## Canonical domain policy and migration

**Current target:** `https://ugcflow.nexoraagent.online/`

1. Keep one indexable host. Ensure `http://` and any `www`/non-`www` variant redirect (301) to `https://ugcflow.nexoraagent.online/`.
2. Do **not** use `https://ugcflow.in` in metadata until that domain is live, serves the same site, and redirects/redirect policy is settled.
3. If `ugcflow.in` has ever been linked or indexed, configure a 301 redirect from every `ugcflow.in` URL to the equivalent production URL (homepage to homepage, legal to legal; new paths have no old equivalents), verify it, then use Search Console's Change of Address if available. Confirm in registry/DNS/Vercel and update the email/legal references only after the domain is operational.
4. **Future domain migration:** set `NEXT_PUBLIC_SITE_URL` to the new origin at build time, deploy, verify canonical/OG/sitemap/robots all use it, 301 every old URL to its equivalent new URL, update Search Console/Bing properties and submit the new sitemap, update internal/legal/email references, and keep redirects live long-term. Do not run two indexable canonical hosts indefinitely.
5. Do not include `ugcflow.nexoraagent.online` and a future short domain in the same sitemap.

## Verification tooling

`scripts/seo-check.mjs` starts from the built production server (`SEO_BASE_URL`, default `http://localhost:3100`) and checks:

- `/sitemap.xml` exists, has no duplicate routes, uses expected origin (default `https://ugcflow.nexoraagent.online`), includes key pages and excludes `/login`.
- `/robots.txt` references the expected sitemap and disallows `/api/` and `/login`.
- Every sitemap URL returns 200, has a unique title and description, exactly one H1, canonical and OG URL matching the expected origin/path, absolute OG image, Twitter card, no legacy `ugcflow.in` URLs and no `noindex`.
- JSON-LD blocks parse as JSON and contain expected schema types by page type.
- Internal links resolve with status <400; same-page/cross-page hash links (except `#waitlist-form`, which is handled by the waitlist dialog) point to an existing `id` on the target page.
- `/login` returns 200 and `noindex`; an unknown path returns 404; `/og.png` and `/icon.svg` return 200.

The script's title/description length warnings are editorial guardrails, not hard search-engine limits. It does not replace Google's Rich Results Test, Schema Markup Validator, Lighthouse or field Core Web Vitals.

## Remaining technical tasks / limits

- **Deploy required:** changes are local; production remains on the previous metadata/sitemap until committed, pushed and redeployed.
- **Env verification:** add `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and/or `NEXT_PUBLIC_BING_SITE_VERIFICATION` in Vercel when available, then redeploy for meta verification tags (DNS verification is also fine).
- **Analytics:** no GA4/Clarity or other analytics was added. Update privacy disclosures/consent if analytics is introduced.
- **External validators:** no live Google Rich Results Test or Schema.org validator call was available in this environment; run after deployment.
- **Unused legacy sections:** components such as `for-brands-section.tsx`, `shopify-section.tsx`, `about-section.tsx` and `waitlist-section.tsx` remain in the codebase but are commented out of the homepage. If re-enabled, update their present-tense capability claims to match `SEO_PRODUCT_TRUTH.md` and remove dead anchors.
- **No hreflang or localized versions:** site is `en-IN` only. Add only if real localized content exists.
