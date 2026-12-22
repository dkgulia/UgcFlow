# 09 — Performance and Core Web Vitals

## Status

No Lighthouse, PageSpeed Insights, CrUX field data or browser performance trace was available in this environment. The numbers below are **local production-build measurements**, useful as a baseline but not substitutes for field or lab audits after deployment.

## Measurements taken (local `next start`, 23 Dec 2026)

| Page | HTML raw bytes | HTML gzip bytes (approx) |
| --- | ---: | ---: |
| `/` | 429,860 | 53,191 |
| `/shopify-review-collection` | 118,498 | 19,232 |
| `/whatsapp-review-collection` | 123,019 | 19,491 |
| `/ugc-collection-platform` | 130,202 | 21,390 |
| `/solutions/beauty-skincare` | 117,792 | 19,193 |
| `/blog` | 95,004 | 14,774 |
| `/blog/how-to-collect-product-reviews-on-shopify` | 98,309 | 18,349 |
| `/privacy` | 70,899 | 14,128 |
| `/terms` | 70,137 | 14,059 |

- Homepage references 9 script files; their uncompressed source size totals ~623,570 bytes and gzip-compressed estimate totals ~192,831 bytes. This is an approximate first-load JS reference check, not an official Next.js first-load JS metric.
- `/_next/image?url=%2Fimages%2Fhero-serum.jpg&w=1080&q=75` returned 200 `image/jpeg` at **55,469 bytes**, versus a 216,298-byte local fallback source. This confirms responsive `next/image` optimisation is working in production mode.
- Largest local fallback images in `public/images`: `ugc-hands.jpg` ~656 KB, `serum-linen.jpg` ~553 KB, `beauty-portrait.jpg` ~388 KB, `ritual-hands.jpg` ~345 KB. These are used through `next/image` (with remote Unsplash primary and local fallback), so clients should receive optimised responsive variants rather than raw files when the optimiser is healthy.
- `/og.png` is 276,857 bytes and 1200×630. It is a social-sharing asset, not a page LCP image.
- Fonts are local WOFF2 via `next/font/local` with `display: "swap"`; the two Instrument Serif files total about 32 KB in `public/fonts`. Geist is loaded via `geist/font`.
- Build output: 21 static/generated page paths in Next.js build; public sitemap has 13 URLs. `/api/waitlist` is dynamic as expected.

## Existing performance-positive choices

- `next/image` is used through `ImageWithFallback` with `sizes`, `fill` and `object-cover` in editorial and mockup imagery; hero uses `priority`. Remote Unsplash is restricted by `images.remotePatterns` in `next.config.ts` and has local fallbacks.
- Local fonts reduce third-party font requests and layout shift risk.
- No new UI/animation or analytics libraries were added for this SEO work. All new pages reuse existing CSS/layout primitives.
- Landing and article pages have lighter HTML payloads than the homepage (roughly 118–130 KB raw / 19–21 KB gzip for landing pages; ~95–98 KB raw / 15–18 KB gzip for blog pages).
- Structured data is JSON-LD inline and small; no heavy embeds or third-party widgets were added.
- Semantic headings and image alt/captions improve accessibility and parsing; interactive details elements work without extra JS.

## Risks and observations

1. **Homepage HTML/JS weight:** the homepage has the heaviest HTML/RSC payload (~430 KB raw, ~53 KB gzip) and the most client-side interactive/mockup components. This is likely fine on desktop but should be measured on mobile mid-range devices and Indian 4G networks after deploy.
2. **Third-party image dependency:** primary image sources are on `images.unsplash.com`, fetched through the Next image optimiser at request time; local fallbacks protect availability but can be heavier if triggered. The client-side `ImageWithFallback` boundary also adds hydration for image components.
3. **LCP not verified:** the hero `priority` hint and optimised hero response are positive signals, but LCP, INP and CLS must be measured with PageSpeed Insights/Lighthouse/CrUX after the new build is live.
4. **Homepage markup complexity:** many `Reveal` wrappers and client mockups contribute to hydration/RSC payload. Audit before adding more interactive homepage modules.
5. **Social image weight:** 277 KB PNG is acceptable for OG crawlers but could be re-exported as a smaller PNG/JPG/WebP (~100–150 KB) while keeping 1200×630 dimensions.
6. **No caching/CDN review:** Vercel defaults were not inspected for custom cache headers; `/images` and hashed `/_next/static` assets should remain cacheable.

## Core Web Vitals targets (goals, not current results)

| Metric | Good target | How to measure |
| --- | --- | --- |
| LCP | ≤ 2.5s at p75 mobile | PageSpeed Insights + CrUX after deploy |
| INP | ≤ 200ms at p75 | CrUX + lab interaction trace |
| CLS | ≤ 0.1 at p75 | Lighthouse + CrUX |

## Recommended next steps (priority order)

1. **Deploy, then run PageSpeed Insights** on mobile and desktop for `/`, one landing page (`/shopify-review-collection`) and one article (`/blog/whatsapp-review-requests-after-delivery`). Record LCP element, LCP time, CLS, INP/TBT and opportunities in this file.
2. **If mobile LCP is weak:** test serving the local hero image as the primary source (or a compressed local WebP/AVIF) so the LCP image does not depend on a remote fetch; add explicit preload only if the hero image is confirmed as the LCP element.
3. **Compress local fallback images** with a modern encoder (e.g. convert `ugc-hands.jpg`, `serum-linen.jpg`, `beauty-portrait.jpg`, `ritual-hands.jpg` to smaller quality/WebP) while verifying visual quality. Keep `next/image` responsive sizing.
4. **Audit client boundaries on the homepage** if INP/TBT is high: check whether some mockups/Reveal wrappers can be server-rendered or deferred without degrading design.
5. **Re-export `/og.png`** at a smaller file size if social-crawler performance matters; maintain 1200×630 and keep the current `og:image:width/height` metadata accurate.
6. **Set a monitoring habit:** monthly PSI check on the same three URLs; record date, device, field/lab distinction and any changes. Do not claim a score that was not measured.

## Verification commands

```bash
npm run lint
npx tsc --noEmit
npm run build
# with production server on port 3100:
npm run start -- -p 3100
npm run seo:check
```

No performance score is claimed in this document beyond the local measurements above because Lighthouse/CrUX were unavailable.
