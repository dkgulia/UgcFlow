# UGCFlow Product Truth

Last verified against source: 23 December 2026
Source of truth: this repository at the time of writing. If a claim below is not supported by the repository or by the user's supplied facts, treat it as unknown rather than as a marketing fact.

## 1. What UGCFlow is

- **Product:** UGCFlow, a pre-launch, invite-only review and UGC collection product.
- **Parent brand:** NEXORA (supplied business fact; now reflected in the footer and Organization schema).
- **Operating model:** Waitlist / early access. No self-serve accounts, no public pricing and no confirmed paid plan at the time of this review.
- **Stage:** Pre-launch and in active build with early Indian D2C brands. Do not describe the product as generally available, launched, or already delivering customer results.
- **Core problem:** Growing Shopify D2C brands want specific product feedback and visual proof, but review requests sent at the wrong time or through crowded, form-heavy channels get ignored.
- **Intended workflow:** Connect a Shopify store → sync order and delivery information → send post-delivery WhatsApp review requests using an approved WhatsApp Business setup → collect ratings, reviews, customer photos and short videos → organize submissions in one dashboard.
- **Initial ICP:** Indian D2C brands on Shopify, especially beauty, skincare and personal care, with roughly 100–3,000 orders per month (per existing on-site FAQ content).
- **Primary conversion:** Join the early-access waitlist (`/#waitlist-form`, opened through the waitlist dialog on any page).

## 2. What exists in the repository today

| Area | Status | Evidence / notes |
| --- | --- | --- |
| Marketing homepage | Live / implemented | `src/app/page.tsx`, `src/components/marketing/*` |
| Early-access waitlist UI and API | Implemented | Waitlist dialog, `src/components/forms/waitlist-form.tsx`, `src/app/api/waitlist/route.ts` |
| Google Sheets webhook receiver | Implemented for testing/operations | `scripts/google-sheets-waitlist.gs`; `.env.local` configured locally and gitignored |
| Product application/accounts | Not present | No authenticated product routes, no billing, no self-serve dashboard |
| Shopify store sync | Planned | Described in planned workflow; no product integration code in this website repository |
| WhatsApp Business messaging | Planned; dependent on Meta rules | Requires WhatsApp Business account, approved templates and opt-in |
| Customer review / photo / video collection | Planned | Illustrated with sample-data mockups; not a live customer workflow in this repo |
| Review dashboard | Planned | Dashboard mockups are illustrative; sample metrics are not results |
| Pricing | Not announced | Do not publish numbers, plans, guarantees or free trials |
| Customer logos, case studies or results | None verified | Do not publish invented customers, ratings, revenue, response rates or logos |
| Analytics / Search Console integration | Not connected as of this review | Metadata verification hooks exist via env vars; no analytics script added |

## 3. Required claim language

**Use for planned capability**
- “UGCFlow is being built to…”
- “The planned workflow…”
- “Designed to…”
- “Early access · in active build”
- “Will need a WhatsApp Business account, approved templates and customer opt-in.”
- “Product previews use sample data and are illustrative.”

**Do not use**
- “UGCFlow sends thousands of WhatsApp requests…” / “Brands using UGCFlow see…” unless verified future evidence exists.
- “Trusted by leading D2C brands” or invented testimonials.
- “Get more reviews guaranteed,” “increase conversions by X%,” “98% open rate,” or any unverified statistic.
- “WhatsApp is free/unlimited” or any suggestion that UGCFlow bypasses WhatsApp/Meta consent, template or messaging rules.
- “Medical, curative or guaranteed results” in beauty/skincare copy.
- A pricing claim such as “free plan” or “starts at ₹X” until the business confirms it.

## 4. Compliance and trust constraints

- WhatsApp business-initiated requests require a WhatsApp Business account, approved templates, customer opt-in and respect for opt-outs.
- Shopify is a trademark of Shopify Inc.; WhatsApp is a trademark of Meta Platforms, Inc. UGCFlow is presented as an independent product by NEXORA.
- Review collection must not pressure customers toward positive reviews or hide honest negative feedback.
- Customer photos/videos need clear permission before reuse in product pages, social, email or paid ads.
- Beauty/skincare prompts should ask about customer experience (texture, feel, routine, finish) and avoid asking customers to make medical claims or guaranteed-result promises.
- Privacy/legal copy currently describes a pre-launch waitlist website; it is not a substitute for product-specific terms, DPA or legal review before launch.

## 5. Truth constraints for future content

Before publishing a claim about features, integrations, customers, pricing, compliance or performance, verify it against the live product or the business owner and update this file. Any external competitive claim should be labelled as an observation from a dated source and re-checked before publication. Search volume, keyword difficulty, SERP rank, Lighthouse scores and conversion baselines were not available from paid tools during this review; record them as unknown until measured.
