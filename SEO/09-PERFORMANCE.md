# 09 — Performance and Core Web Vitals

## Status

Local production-build Lighthouse audits were run on 23 December 2026 after fixing the accessibility and performance issues found in the first clean audit. No PageSpeed Insights, CrUX field data or real mobile-device network data was available, so scores below are local lab measurements and not field results.

## Lighthouse results (local `next start`, clean headless Chrome, no extensions)

| Run | Performance | Accessibility | Best Practices | SEO | LCP | FCP | TBT | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| User-reported run (extension warning) | 67 | 89 | 96 | 100 | — | — | — | — |
| Clean desktop before fixes | 98 | 87 | 100 | 100 | 1.2s | 0.5s | 10ms | 0 |
| Clean desktop after fixes | 99 | 100 | 100 | 100 | 1.0s | 0.4s | 40ms | 0 |
| Clean mobile after fixes (best of repeated local runs) | 85 | 100 | 100 | 100 | 3.7s | 1.3s | 250ms | 0 |

Repeated mobile audits ranged from 77 to 85 Performance while the shared machine was under heavy CPU load; Accessibility, Best Practices and SEO stayed at 100. Mobile LCP is the remaining lab issue: Lighthouse simulates a 3.7–4.0s LCP for the hero copy, while desktop LCP is 1.0s. Field data is still required to confirm real-device results.

## Changes made after the first Lighthouse audit

- Fixed `aria-allowed-role` by moving `role="img"` off invalid `<figure>` elements onto inner wrapper `<div>` elements in the hero composition, WhatsApp mockup and dashboard preview.
- Fixed `list` / `listitem` semantics by making the problem section’s `<li>` elements direct children of `<ol>`.
- Fixed `color-contrast` by darkening the `--color-faint` token from `#9c978d` to `#67635d`, and adjusting two mockup accent colors for readable contrast. The decorative footer wordmark is now generated with a CSS pseudo-element so it is not exposed as low-contrast text.
- Switched editorial images to the local `/public/images` assets as the primary source; the remote Unsplash dependency and the client-side image fallback state were removed. `next/image` still serves responsive optimized variants.
- Changed deprecated Next 16 image `priority` usage to `loading="eager"` plus `fetchPriority="high"` on the hero and article lead images.
- Converted `Reveal` from a client component with 56 IntersectionObserver instances into a server component using CSS scroll-driven animations, with above-the-fold elements excluded and ambient motion disabled on small screens.
- Preserved the pre-existing Product Hunt badge and its remote `api.producthunt.com` pattern; its 4-hour third-party cache lifetime is outside this codebase’s control.

## Measurements taken (local `next start`, 23 Dec 2026)

| Page | HTML raw bytes | HTML gzip bytes (approx) |
| --- | ---: | ---: |
| `/` | 404,457 | 51,434 |
| `/shopify-review-collection` | 118,498 | 19,232 |
| `/whatsapp-review-collection` | 123,019 | 19,491 |
| `/ugc-collection-platform` | 130,202 | 21,390 |
| `/solutions/beauty-skincare` | 117,792 | 19,193 |
| `/blog` | 95,004 | 14,774 |
| `/blog/how-to-collect-product-reviews-on-shopify` | 98,309 | 18,349 |
| `/privacy` | 70,899 | 14,128 |
| `/terms` | 70,137 | 14,059 |

- `/_next/image?url=%2Fimages%2Fhero-serum.jpg&w=640&q=75` returned 200 `image/jpeg` at 25,979 bytes, confirming responsive `next/image` optimization from the local image source.
- Largest source images in `public/images`: `ugc-hands.jpg` ~656 KB, `serum-linen.jpg` ~553 KB, `beauty-portrait.jpg` ~388 KB, `ritual-hands.jpg` ~345 KB. Clients receive optimized responsive variants rather than the raw files when the optimizer is healthy.
- `/og.png` is 276,857 bytes and 1200×630; it is a social-sharing asset, not a page LCP image.
- Fonts are local WOFF2 via `next/font/local` and `geist/font` with `display: "swap"`; no third-party font requests.
- Build output: 21 static/generated page paths; public sitemap has 13 URLs. `/api/waitlist` is dynamic as expected.

## Remaining opportunities and risks

1. **Mobile LCP simulation:** the hero paragraph is reported with a large simulated render delay under Lighthouse mobile CPU/network throttling. Measure with PageSpeed Insights and real devices after deployment before making further visual trade-offs.
2. **DOM size:** the homepage still contains ~1,573 elements because of detailed illustrative mockups; Lighthouse flags DOM size above its recommendation. Simplifying mockups or making them static images is the main remaining performance option if mobile LCP/TBT stays high.
3. **Client boundaries:** `SiteHeader`, `WaitlistDialog`, `WaitlistForm` and `HashScroll` are still client components; React hydration contributes to mobile main-thread work. They are functional requirements for navigation, modal submission and hash routing.
4. **Third-party badge:** the Product Hunt badge is remote and returns a short cache TTL. Serving a local copy or proxying it would remove that cache warning but is outside the core site assets.
5. **No field data:** Core Web Vitals must be measured after deployment through CrUX/PageSpeed Insights; do not treat local lab scores as field results.
6. **Social image weight:** 277 KB PNG is acceptable for OG crawlers but could be re-exported smaller while keeping 1200×630 and updating metadata.

## Core Web Vitals targets (goals, not field results)

| Metric | Good target | How to measure |
| --- | --- | --- |
| LCP | ≤ 2.5s at p75 mobile | PageSpeed Insights + CrUX after deploy |
| INP | ≤ 200ms at p75 | CrUX + lab interaction trace |
| CLS | ≤ 0.1 at p75 | Lighthouse + CrUX |

## Recommended next steps (priority order)

1. Deploy, then run PageSpeed Insights on mobile and desktop for `/`, one landing page (`/shopify-review-collection`) and one article (`/blog/whatsapp-review-requests-after-delivery`). Record LCP element, LCP time, CLS, INP/TBT and opportunities in this file.
2. If mobile LCP remains high on real devices, simplify above-the-fold mockup DOM or render heavy illustrative mockups as optimized images while keeping the surrounding copy live text.
3. Re-check the `SiteHeader`/`WaitlistDialog` client bundle and hydration cost; defer or slim any interaction that is not needed before first input.
4. Compress the largest local images with a modern encoder if image delivery remains a bottleneck after field testing.
5. Re-export `/og.png` at a smaller file size if social-crawler performance matters.
6. Record monthly PSI checks for the same three URLs and distinguish lab from field data.

## Verification commands

```bash
npm run lint
npx tsc --noEmit
npm run build
# with production server on port 3100:
npm run start -- -p 3100
npm run seo:check
```

Lighthouse commands used:

```bash
npx --yes lighthouse@12.6.1 http://localhost:3100 --preset=desktop --quiet --chrome-flags='--headless=new --no-sandbox --disable-extensions' --output=json --output-path=/tmp/lh-home-desktop-final.json
npx --yes lighthouse@12.6.1 http://localhost:3100 --quiet --chrome-flags='--headless=new --no-sandbox --disable-extensions' --output=json --output-path=/tmp/lh-home-mobile-final.json
```
