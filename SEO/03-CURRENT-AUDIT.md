# 03 — Baseline SEO Audit (Before Changes)

Audit performed: 23 December 2026
Scope: this repository and the inspected public site at `https://ugcflow.nexoraagent.online/`. No Google Search Console, analytics, paid keyword tool or Lighthouse/PageSpeed data was available, so indexation, rankings, keyword volume and field Core Web Vitals remain **unknown** rather than assumed.

## Executive summary

The site had a strong, distinctive editorial design, working waitlist conversion mechanics and a small set of public pages, but its SEO layer was not production-ready. The biggest issue was a fundamental domain mismatch: metadata, canonical tags, robots and sitemap were configured for `https://ugcflow.in`, while the live deployment inspected was `https://ugcflow.nexoraagent.online`. Search engines were being pointed at an unreachable host.

The second issue was thin indexable architecture: only `/`, `/privacy` and `/terms` were in the sitemap, while `/blog` and a capitalised `/Privacy` returned 404. There were no commercial landing pages, no blog, no structured data, no visible breadcrumbs and no per-page OG/Twitter metadata beyond the root defaults.

## Findings before implementation

| Area | Baseline finding | Severity | Status after this work |
| --- | --- | --- | --- |
| Production/canonical host | `site.url` was `https://ugcflow.in`; live HTML canonical, OG URL, robots host and sitemap used that host, which did not respond. | Critical | Fixed in source to default to `https://ugcflow.nexoraagent.online` with optional `NEXT_PUBLIC_SITE_URL` override; requires deploy to affect live. |
| Sitemap | Only 3 URLs (`/`, `/privacy`, `/terms`), stale URL host and dates. | High | Rebuilt dynamically with 13 public URLs including landing pages and blog. |
| Robots | Pointed to `https://ugcflow.in/sitemap.xml`; only disallowed `/api/`. | High | Uses production origin; disallows `/api/` and `/login`; sitemap verified. |
| `/login` indexation | Returned 200 with noindex meta already, but not excluded from crawling. | Medium | Kept `noindex` and disallowed in robots; excluded from sitemap. |
| Missing routes | `/blog` 404; `/Privacy` 404; no commercial landing pages. | High | `/blog` + 5 articles + 4 landing pages created; routes lowercase and internally linked. |
| Metadata | Root metadata existed, but child pages had minimal unique metadata; legal pages inherited root OG URL; no global title/description strategy. | High | Central metadata helper used across all public pages with unique titles, descriptions, canonical, OG, Twitter and article timestamps where relevant. |
| Headings | Homepage and legal pages had H1s; new pages need single H1 and logical H2/H3 hierarchy. | Medium | All 13 sitemap pages validated for exactly one H1. |
| Structured data | None found in baseline. | High | Added Organization, WebSite, SoftwareApplication, FAQPage, WebPage, BreadcrumbList, Blog and BlogPosting JSON-LD; validated by automated script. |
| Internal linking | Navigation/footer linked to removed/anchored sections (`#for-brands`, `#about`, `#shopify`) and an incomplete sitemap; no links to commercial content. | Medium | Nav/footer updated; feature cards link to landing pages; landing/blog pages cross-link to each other. |
| Trust and clarity | Pre-launch status was present in places, but some homepage copy used present-tense live-capability claims; footer said only “independent product.” | Medium | Hero, how-it-works, WhatsApp, dashboard and product copy softened to planned/being-built language; status badge added; NEXORA parent brand identified. |
| Legal | Referenced `ugcflow.in`; no schema; inherited root OG URL. | Medium | Domain references updated to `ugcflow.nexoraagent.online`; unique metadata, OG and WebPage/Breadcrumb schema added; updated date aligned. |
| Performance | Existing local image sources were large (up to ~656 KB), and the homepage HTML payload measured ~428 KB raw (~53 KB gzip) in production mode; hero image had `priority` and responsive sizing. | Medium | No Lighthouse/field data available. Existing `next/image` optimisation, local fallbacks, `priority` and local fonts retained; documented further measurement and improvements in `SEO/09-PERFORMANCE.md`. |
| Analytics / verification | No GSC/GA4/Bing evidence available; no analytics script present. | Medium | Optional verification meta env hooks added (`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `NEXT_PUBLIC_BING_SITE_VERIFICATION`); manual setup documented. No tracking installed without approval. |

## Route-by-route baseline notes

| Route | Before | After |
| --- | --- | --- |
| `/` | 200; strong design; metadata present; no JSON-LD; canonical pointed to wrong host; some live-tense feature copy; nav/footer had dead anchored destinations. | 200; unique metadata on production host; Organization/WebSite/SoftwareApplication/FAQPage schema; copy made pre-launch accurate; no dead nav/footer anchors. |
| `/privacy` | 200; canonical relative (resolved against wrong host); inherited root OG URL; no schema. | 200; production canonical/OG; WebPage + BreadcrumbList schema. |
| `/terms` | Same issues as privacy. | Same fixes. |
| `/login` | 200; noindex meta present; not in sitemap. | 200; noindex and robots-disallowed; not in sitemap. |
| `/blog` | 404. | 200; blog index with unique metadata, Blog + Breadcrumb schema and article cards. |
| `/blog/[slug]` | Not implemented. | 5 static-included guides; BlogPosting + BreadcrumbList + FAQPage schema; article OG metadata. |
| Four commercial landing pages | Not implemented. | 200; unique metadata, WebPage + BreadcrumbList + FAQPage schema, interactive early-access CTA. |
| `/robots.txt` | 200; wrong host; narrow disallow list. | 200; production host; sitemap; `/api/` and `/login` disallowed. |
| `/sitemap.xml` | 200; 3 URLs on wrong host. | 200; 13 URLs on production host; excludes `/login` and API. |
| Unknown paths | Next not-found page. | Styled 404 returned; `/this-route-should-not-exist` verified 404. |

## Baseline content and trust gaps (addressed or documented)

- No visible explanation of what a visitor gets by joining the waitlist beyond “join the waitlist.” Landing pages and blog add specific expectations and pre-launch caveats.
- No identification that the product is in active build on commercial landing pages; now shown near the hero and CTA on each.
- No on-site routes for organic search journeys beyond the homepage; now covered by four solution landing pages and five guides.
- Parent brand NEXORA was not surfaced in the footers/identity; now stated as “UGCFlow is a NEXORA product” and in Organization schema, while retaining independent-product disclaimer.
- Still absent and not fabricated: named customers, testimonials, live demo video, pricing, LinkedIn/company page, founder identity, external reviews and launch date. Recommend adding only when verified.

## Remaining baseline limitations

- Production changes were made locally and are not live until the repository is committed, pushed and redeployed.
- No server-side redirect map was needed for the current site because no previously indexed commercial URLs existed in source; however `ugcflow.in` may still need owner-side 301 redirects to the production domain if it has ever been indexed or linked. Confirm in Search Console and DNS/registrar.
- Search Console, Bing Webmaster Tools, GA4 and a rank-tracking baseline remain manual setup items.
- Lighthouse/Core Web Vitals could not be measured in this environment; run after deployment and record field data.
