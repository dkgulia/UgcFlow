# 01 — Product Understanding and SEO Positioning Foundation

## Product truth summary

UGCFlow is a pre-launch, invite-only product by NEXORA. It is being built for Indian Shopify D2C brands that want to collect more specific product reviews and visual UGC after delivery.

- **Job to be done:** “Help me get honest, useful feedback and customer photos/videos after a product arrives, without manually chasing every customer or stitching together spreadsheets and DMs.”
- **Intended mechanism:** Shopify order/delivery sync → timed WhatsApp review request → in-thread customer reply (rating, review, photo, video) → one review/UGC dashboard.
- **Primary audience:** Founder-led or small marketing/retention teams at Indian beauty, skincare and personal-care Shopify brands, roughly 100–3,000 orders/month.
- **Secondary audience:** Other Indian Shopify D2C categories with a visual or experience-led product (haircare, home, food, accessories), plus later international Shopify brands.
- **Current stage:** Pre-launch, early access, in active build. The site's primary goal is qualified waitlist signups, not self-serve purchase.

## Problem and demand triggers

1. **Timing:** Review requests often arrive at checkout or on an arbitrary schedule, before the product has been received and used.
2. **Channel noise:** Email review asks compete with promotional mail; forms add password/account friction.
3. **Visual proof gap:** Text ratings do not show texture, scale, packaging, fit or real-world use.
4. **Operational drag:** Manual WhatsApp follow-ups, screenshots and spreadsheets do not scale past early order volume.
5. **Compliance anxiety:** Brands know WhatsApp requires business accounts, templates and opt-in, but are unsure how to operationalise it.

## Buying triggers and objections

| Trigger | Objection / concern | Content response |
| --- | --- | --- |
| Orders are growing and review collection feels manual | “Will this actually save time or create another tool to manage?” | Show the delivery-triggered workflow and one-dashboard promise as a planned workflow, with early-access positioning. |
| Good reviews are mostly generic | “How do I get specific, useful feedback?” | Give product-specific prompt examples and explain why timing after delivery matters. |
| Customers already message the brand on WhatsApp | “Can we ask for reviews there?” | Explain Business account, approved templates, opt-in and opt-out requirements plainly. |
| Wants photos/videos but fears content deserts | “Will customers actually share media?” | Explain optional, low-friction requests and permission-first reuse; avoid promising response rates. |
| Unsure if the product is ready | “Is UGCFlow live? What does it cost?” | Be explicit: pre-launch, invite-only, pricing not announced; collect waitlist signups and invite questions. |

## Entity and topical map

- **Brand entity:** UGCFlow (product) → NEXORA (parent brand), URL `https://ugcflow.nexoraagent.online/` (the current production URL per the project brief). `ugcflow.in` is not the current canonical target and must not be used in metadata, sitemap or robots.
- **Category entity:** Shopify review collection / UGC collection platform / WhatsApp review requests.
- **Platform entities:** Shopify (store, orders, delivery, product pages), WhatsApp Business / Meta (business messaging, approved templates, opt-in), NEXORA.
- **Core topics:** post-delivery review requests; WhatsApp review collection; photo and video reviews; UGC collection and permission; beauty/skincare review prompts; review workflow operations.
- **Adjacent entities to distinguish clearly:** email review requests, SMS, review widgets, loyalty/referral platforms, WhatsApp API providers, generic customer support inboxes. Do not imply integrations or partnerships that are not verified.

## Feature maturity matrix

| Capability | Maturity | SEO treatment |
| --- | --- | --- |
| Shopify order/delivery sync | Planned / active build | Describe as designed workflow, not enabled on this website. |
| WhatsApp post-delivery requests | Planned / depends on WhatsApp Business account, templates, opt-in | Explain prerequisites prominently on landing pages and blog posts. |
| Reviews, photos, short videos collection | Planned | Use “will be able to” / “being designed to”; mockups marked illustrative. |
| Unified review/UGC dashboard | Planned | Mark previews as sample data; do not claim live customer metrics. |
| Waitlist / early access | Live | Clear CTA across site, mobile-friendly dialog, `/api/waitlist` route. |
| Self-serve signup or pricing | Not available | No pricing page or price claims; state “not announced yet.” |

## Editorial boundaries

- Write for Indian D2C operators in plain, practical language; avoid inflated growth-hacking claims.
- Distinguish **education** (how to collect reviews, message examples, consent basics) from **product conviction** (how UGCFlow is being built to help). Education can be useful even before launch.
- Use entity-consistent wording: “reviews, customer photos and short videos” rather than vague “content.”
- Prefer specific nouns that match search intent: “Shopify review collection,” “WhatsApp review requests,” “photo and video reviews,” “UGC collection platform,” “skincare product reviews.”
- Include early-access status on every commercial page near the top and near the CTA.
- Never invent metrics, testimonials, customers, integrations, pricing or competitor capabilities. External landscape observations live in `SEO/02-COMPETITOR-LANDSCAPE.md` and must be re-verified before use in public comparison content.

## Open questions to confirm with the business

1. Is `https://ugcflow.nexoraagent.online` acceptable as the long-term canonical host, or will a shorter custom domain launch later? If the domain changes, follow the migration plan in `SEO/08-TECHNICAL-SEO.md`.
2. What is the legal entity name for privacy/terms and Organization schema (currently NEXORA as parent brand and `hello@ugcflow.in` as contact email)?
3. Which early-access brands, if any, have consented to be named as design partners or case studies?
4. When WhatsApp/Shopify onboarding is live, which features are genuinely self-serve vs manually onboarded?
5. What pricing or pilot terms will be announced, and when?
