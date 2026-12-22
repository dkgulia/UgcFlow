# 06 — Landing Page Content Implementation

Four commercial landing pages were created with a shared template and unique copy. Each page is written for a distinct search intent, avoids duplicate body content, states early-access status near the top, uses sample-data disclaimers on mockups and matches its FAQ schema to visible FAQ text.

| URL | H1 | Primary intent / keywords | Unique angle | Implementation file(s) |
| --- | --- | --- | --- | --- |
| `/shopify-review-collection` | “Turn delivered Shopify orders into reviews your customers actually want to give.” | Shopify review collection, review requests after delivery, review app for D2C | End-to-end post-delivery workflow from Shopify order/delivery data to WhatsApp request and dashboard | `src/app/shopify-review-collection/page.tsx`, `src/lib/landing-pages.ts`, `src/components/marketing/landing-page.tsx` |
| `/whatsapp-review-collection` | “Collect reviews where your customers already spend their time: WhatsApp.” | WhatsApp review collection, WhatsApp review requests, Shopify WhatsApp reviews | Conversational channel, message quality, WhatsApp Business account / approved templates / opt-in and opt-out | Same shared files; page data under that path |
| `/ugc-collection-platform` | “Collect customer photos and videos without turning it into a content chase.” | UGC collection platform, customer photo/video reviews, photo reviews for Shopify | Media as part of the post-delivery ask; consent-aware library; low-friction in-thread submissions | Same shared files |
| `/solutions/beauty-skincare` | “Skincare customers review results, texture and routine. Ask better questions.” | Skincare product reviews, beauty brand review collection, beauty UGC | Product-specific prompts (texture, finish, routine), responsible claims and permission for customer media | Same shared files |

## Conversion elements common to all landing pages

- Top status pill: “Early access · In active build.”
- Primary CTA: “Join the early-access list,” pointing to the global waitlist dialog trigger (`#waitlist-form`), which is intercepted by `WaitlistDialog`.
- Secondary CTA: “See how it works,” scrolling to the page's `#workflow` section.
- Pre-launch clarification beneath hero CTAs: “Pre-launch · Invite-only onboarding · No self-serve signup or announced pricing yet.”
- Preview panel labelled “Illustrative product preview” with a note that mockups use sample data and features are evolving.
- Prerequisites panel explaining Shopify store, WhatsApp Business account, approved templates, customer opt-in (and beauty-specific consent/claims guardrails).
- FAQ uses plain-language pre-launch answers; first item is open by default for scannability.
- Final dark CTA band with waitlist button and “Read the blog” link.

## Content truth guardrails applied

- Planned capabilities are phrased as “being built to,” “designed to,” “will be able to,” or “planned workflow.”
- No claims of current live integrations, current customer results, review volume, response rates, rankings or pricing.
- WhatsApp pages explicitly say the business needs a WhatsApp Business account, approved templates, customer opt-in and opt-out handling. UGCFlow is not positioned as a workaround for WhatsApp policies.
- Beauty/skincare copy distinguishes customer experience from medical claims. It says “do not ask customers to make medical claims” and recommends complying with advertising standards.
- Consent is separated from collection: a customer sharing media in a review conversation is not assumed to have granted ad usage rights.
- No customer names, logos, case studies or invented testimonials appear. Mockups say “sample data.” Existing editorial images are captioned as illustrative Unsplash photography, not customer content.

## Metadata pattern

Each route uses `createMetadata` from `src/lib/seo.ts`:
- absolute title and meta description unique per page;
- absolute self-canonical on `site.url`;
- Open Graph with `en_IN`, site name, url, title, description and 1200×630 `/og.png`;
- Twitter `summary_large_image`;
- `index, follow` for landing pages;
- JSON-LD `WebPage`, `BreadcrumbList`, `FAQPage` (schema answers sourced from the same data array rendered in the accordion).

## Homepage changes

- Metadata now uses the production domain and a clearer description with pre-launch language.
- Added Organization, WebSite, SoftwareApplication and FAQPage JSON-LD in `src/app/page.tsx`.
- Hero copy changed from present-tense automation claims to “is being built to / designed to” language; added visible “Early access · in active build” status.
- Product feature cards softened to planned language and now link to the relevant commercial pages.
- How-it-works, WhatsApp and dashboard copy softened to planned language; the WhatsApp section's dead `#shopify` anchor now points to `/shopify-review-collection`.
- Footer copy says the product is being built, identifies NEXORA as parent brand, and replaces dead section anchors with real routes.
- FAQ answers rewritten to distinguish planned workflow from existing functionality; pricing and self-serve status are stated plainly.

## Content maintenance notes

- Update `SEO_PRODUCT_TRUTH.md` whenever a planned capability goes live, pricing changes or onboarding requirements change.
- Dates: legal pages now show “23 December 2026”; blog posts show published/updated `2026-12-23`; sitemap `lastmod` values match these dates. When substantive edits are made later, update the article's `dateModified` and sitemap date together.
- If new landing pages are added, add them to `navLinks`/`footerLinks` where appropriate, `src/app/sitemap.ts`, the internal-link graph and `SEO/05-PAGE-ARCHITECTURE.md`.
