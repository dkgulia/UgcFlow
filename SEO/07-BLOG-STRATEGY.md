# 07 — Blog Strategy, Content Roadmap and Article Briefs

## Purpose

The blog builds topical authority around post-delivery feedback, WhatsApp review requests, visual UGC and beauty/skincare review operations. It must be useful to an operator even before UGCFlow is generally available, while honestly positioning UGCFlow as an early-access product being built for this workflow. No invented benchmarks, customer stories or statistics are allowed.

## Clusters

1. **Shopify review operations** — timing, collection workflow, request copy, organization, measuring.
2. **WhatsApp review requests** — Business account setup, template approval, opt-in/out, message examples, conversational replies.
3. **Photo, video and UGC** — asking for media, friction, permission, storage and reuse.
4. **Beauty and skincare** — specific prompts, routine context, responsible claims, customer media.
5. **Review trust and customer care** — responding to negative feedback, incentives, authenticity.

## Published articles (first batch)

All five articles are implemented in `src/lib/blog.ts`, statically generated at `/blog/[slug]`, linked from `/blog`, included in the sitemap, and marked published/updated `2026-12-23`.

| # | Slug | Title | Cluster | Primary intent | Related commercial destination |
| --- | --- | --- | --- | --- | --- |
| 1 | `/blog/how-to-collect-product-reviews-on-shopify` | How to Collect Product Reviews on Shopify After Delivery | Shopify operations | Informational how-to | `/shopify-review-collection` |
| 2 | `/blog/how-to-collect-photo-and-video-reviews-on-shopify` | How to Collect Photo and Video Reviews on Shopify | Photo/video | Informational how-to | `/ugc-collection-platform` |
| 3 | `/blog/whatsapp-review-requests-after-delivery` | WhatsApp Review Requests After Delivery: A Practical Guide | WhatsApp | Informational/commercial investigation | `/whatsapp-review-collection` |
| 4 | `/blog/how-to-collect-ugc-for-d2c-brands` | How to Collect UGC for a Small D2C Brand | UGC | Informational how-to | `/ugc-collection-platform` |
| 5 | `/blog/skincare-product-reviews-guide` | How Skincare Brands Can Collect Better Product Reviews | Skincare | Informational/commercial investigation | `/solutions/beauty-skincare` |

Each published article includes: unique title/description/canonical/OG metadata; H1; published & updated date; author line; editorial image with illustrative caption; key takeaways; structured H2 sections; sample message where relevant marked as example copy; visible FAQ matching FAQPage JSON-LD; related links; CTA; and BlogPosting/BreadcrumbList schema.

## 20 article opportunities

Status: **Published** (5) or **Backlog** (15). Priority considers commercial relevance, credibility at pre-launch and uniqueness versus generic competitor content. Search volumes are unknown.

| # | Working title | Target query theme | Cluster | Intent / funnel | Format | Priority | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | How to Collect Product Reviews on Shopify After Delivery | collect reviews on Shopify; post-delivery review workflow | Shopify ops | Informational / MOFU | Long-form guide | High | Published |
| 2 | How to Collect Photo and Video Reviews on Shopify | Shopify photo video reviews; collect visual reviews | Photo/video | Informational / MOFU | Guide + examples | High | Published |
| 3 | WhatsApp Review Requests After Delivery: A Practical Guide | WhatsApp review request; WhatsApp review collection | WhatsApp | Informational / MOFU | Guide + checklist | High | Published |
| 4 | How to Collect UGC for a Small D2C Brand | UGC collection for D2C; customer content collection | UGC | Informational / MOFU | Guide | High | Published |
| 5 | How Skincare Brands Can Collect Better Product Reviews | skincare product reviews; skincare review collection | Skincare | Informational / MOFU | Guide + prompts | High | Published |
| 6 | WhatsApp Review Request Message Examples for D2C Brands | WhatsApp review request template; review request message examples | WhatsApp | Informational / MOFU-BOFU | Swipe file + guidance | High | Backlog (briefed) |
| 7 | How Long After Delivery Should You Ask for a Review? | how long after delivery to ask for review; review request timing | Shopify ops | Informational / TOFU-MOFU | Short practical guide | High | Backlog (briefed) |
| 8 | How to Ask for Product Reviews Without Sounding Pushy | how to ask customers for reviews; review request without sounding pushy | Reviews | Informational / TOFU | Guide + examples | High | Backlog (briefed) |
| 9 | UGC Permission: How to Ask to Use Customer Photos and Videos | UGC permission; use customer photos permission | UGC | Informational / MOFU | Guide + checklist | High | Backlog (briefed) |
| 10 | How to Set Up WhatsApp Business Review Requests for Shopify | WhatsApp Business review requests setup; WhatsApp template approval | WhatsApp | Informational / MOFU | Step-by-step readiness guide | High | Backlog (briefed) |
| 11 | How to Get Reviews for a New Shopify Store Without Customers Yet | new Shopify store product reviews; how to get first reviews | Startup ops | Informational / TOFU | Guide | Medium | Backlog |
| 12 | Email vs WhatsApp for Review Requests: A Practical Comparison | email vs WhatsApp review requests | Channel strategy | Informational / MOFU | Comparison guide | Medium | Backlog |
| 13 | How to Get More Reviews for a Skincare Brand | get more skincare reviews; skincare review request | Skincare | Informational / MOFU | Guide + examples | Medium | Backlog |
| 14 | How to Organize Customer Reviews, Photos and Videos for a Small Team | organize customer reviews; review management spreadsheet | Operations | Informational / TOFU-MOFU | Workflow guide | Medium | Backlog |
| 15 | How to Use Customer Reviews on Shopify Product Pages | use customer reviews on Shopify; review display | Reviews / ecommerce | Informational / MOFU | Guide with permission notes | Medium | Backlog |
| 16 | How to Handle Negative Product Reviews Without Damaging Trust | handle negative reviews; respond to bad reviews | Trust / customer care | Informational / TOFU | Guide | Medium | Backlog |
| 17 | Product Review Request Timing by Category: Skincare, Haircare, Fashion and Food | review request timing by product | Operations | Informational / TOFU | Practical timing guide | Medium | Backlog |
| 18 | WhatsApp Message Template Checklist for Review Requests | WhatsApp review template approval; WhatsApp template checklist | WhatsApp | Informational / MOFU | Checklist | Medium | Backlog |
| 19 | How to Collect Video Testimonials from Customers by WhatsApp | video testimonials from customers; WhatsApp video reviews | Photo/video | Informational / MOFU | Guide + prompts | Medium | Backlog |
| 20 | How to Measure Review Collection Without Fake Benchmarks | measure review collection; review request metrics | Measurement | Informational / TOFU | Guide + worksheet | Medium | Backlog |

### Additional future ideas (not in the 20 above)

- “Shopify review app vs manual WhatsApp follow-ups: when to switch”
- “UGC consent record template for D2C brands”
- “What to do with customer reviews after you collect them”
- “How to write a product review request for a subscription brand”

## Detailed briefs for the next five articles

### Brief 1 — WhatsApp Review Request Message Examples for D2C Brands

- **Slug:** `/blog/whatsapp-review-request-message-examples`
- **Primary query theme:** WhatsApp review request message examples / WhatsApp review request template
- **Intent:** Informational with commercial investigation; reader wants copy they can adapt.
- **Audience:** Founder or marketing lead already using WhatsApp Business or preparing to.
- **Angle:** Examples are easy to find; most are pushy, campaign-like or ignore template/opt-in rules. Show a framework plus 5–7 short examples by scenario (skincare, haircare, food, fashion, follow-up), clearly marked as copy to adapt and submit for approval.
- **Outline:**
  1. What makes a WhatsApp review request work (brand identification, one clear ask, product context, easy reply, opt-out)
  2. Before you copy: Business account, approved template, opt-in
  3. The anatomy of a good request (breakdown of an annotated example)
  4. Examples by category (beauty/skincare, haircare, fashion, food/wellness, home, repetition/repeat purchase)
  5. Examples of what to avoid (pressure, misleading claims, long questionnaires, promotional tone)
  6. How to adapt and test your template without inventing benchmark claims
  7. FAQs
- **Internal links:** `/whatsapp-review-collection` (primary CTA), `/shopify-review-collection`, `/blog/whatsapp-review-requests-after-delivery`, `/blog/how-to-collect-product-reviews-on-shopify`.
- **CTA:** Join the UGCFlow early-access waitlist.
- **Schema:** BlogPosting, BreadcrumbList, FAQPage.
- **Truth/verification notes:** Label every script “Example copy”; remind readers that templates need approval; no open-rate claims; no fake urgency.

### Brief 2 — How Long After Delivery Should You Ask for a Review?

- **Slug:** `/blog/how-long-after-delivery-to-ask-for-a-review`
- **Primary query theme:** how long after delivery to ask for a review; review request timing
- **Intent:** Informational; quick answer sought.
- **Audience:** Shopify/ops marketer setting review-request timing.
- **Angle:** There is no universal number. Match the wait to the product's usage cycle and customer context. Give a practical table by category (quick-use products, skincare/haircare, supplements, fashion, food, home goods) with ranges framed as examples to test, not scientific truths.
- **Outline:**
  1. Short answer: after delivery + product-appropriate usage time
  2. Why checkout-based requests are too early
  3. Timing examples by product category (ranges labelled as practical starting points, not data)
  4. Adjust for repeat purchase and subscription orders
  5. What to measure when you change timing
  6. How timing fits the UGCFlow planned workflow
- **Internal links:** `/shopify-review-collection`, `/blog/skincare-product-reviews-guide`, `/blog/how-to-collect-product-reviews-on-shopify`, `/whatsapp-review-collection`.
- **CTA:** Join the waitlist.
- **Schema:** BlogPosting, BreadcrumbList, optional FAQPage if FAQ added.
- **Truth/verification notes:** Do not cite invented percentages or studies; be explicit that ranges are heuristics based on product usage, not measured performance.

### Brief 3 — How to Ask for Product Reviews Without Sounding Pushy

- **Slug:** `/blog/how-to-ask-for-product-reviews-without-sounding-pushy`
- **Primary query theme:** how to ask customers for reviews; review request without sounding pushy
- **Intent:** Informational / top-of-funnel.
- **Audience:** Small D2C team writing review requests manually.
- **Angle:** Pressure comes from timing, generic copy, asking for too much and making customers feel obligated. Show a calmer request framework: one product-specific question, optional media, no condition on positivity, easy opt-out and a single reminder at most.
- **Outline:**
  1. Why review requests start to feel pushy
  2. Ask at a moment that makes sense for the customer
  3. Keep the ask small: one product, one question, one reply
  4. Let customers say no (and why that matters for trust)
  5. What not to promise: incentives, conditions and positive-review pressure
  6. Example rewrite: pushy request → calm, specific request
  7. A simple weekly routine that does not chase people
- **Internal links:** `/shopify-review-collection`, `/blog/how-to-collect-product-reviews-on-shopify`, `/blog/whatsapp-review-requests-after-delivery`, `/solutions/beauty-skincare`.
- **CTA:** Join the waitlist.
- **Schema:** BlogPosting, BreadcrumbList.
- **Truth/verification notes:** Avoid claiming “this increases response rates by X.” Describe trust and quality benefits qualitatively; don't give legal advice on incentives—tell readers to check applicable rules.

### Brief 4 — UGC Permission: How to Ask to Use Customer Photos and Videos

- **Slug:** `/blog/ugc-permission-ask-customers-photos-videos`
- **Primary query theme:** UGC permission; customer photo permission; use customer photos
- **Intent:** Informational / middle-of-funnel; high trust topic.
- **Audience:** Beauty/skincare or D2C brand marketer collecting customer content.
- **Angle:** Permission is not one checkbox. Show how to ask for specific channel permissions (website, organic social, paid ads, email), explain credit/editing, keep a simple record and respect withdrawal. Include a plain-language example request, not a legal contract. Advise consulting counsel for formal releases.
- **Outline:**
  1. A shared photo is not the same as ad permission
  2. What to ask: channels, edits, credit, duration
  3. Example permission request message (labeled as a template, not legal advice)
  4. How to keep a simple permission record
  5. Handling edits, context and beauty claims carefully
  6. What to do when a customer says no or later opts out
  7. Checklist before publishing customer content
- **Internal links:** `/ugc-collection-platform`, `/blog/how-to-collect-ugc-for-d2c-brands`, `/blog/how-to-collect-photo-and-video-reviews-on-shopify`, `/solutions/beauty-skincare`.
- **CTA:** Join the waitlist.
- **Schema:** BlogPosting, BreadcrumbList, FAQPage if FAQs are added.
- **Truth/verification notes:** Not legal advice; remind readers to follow applicable advertising/consumer/privacy rules; do not claim UGCFlow currently automates legal consent.

### Brief 5 — How to Set Up WhatsApp Business Review Requests for Shopify

- **Slug:** `/blog/setup-whatsapp-business-review-requests-shopify`
- **Primary query theme:** WhatsApp Business review requests setup; WhatsApp template approval for review requests
- **Intent:** Informational / high commercial investigation; reader is preparing implementation.
- **Audience:** Shopify D2C operator setting up WhatsApp as a review channel.
- **Angle:** A readiness checklist rather than a promise that setup is automatic. Cover Business account/display name, opt-in collection, template drafting and approval, reply handling, opt-out, and what UGCFlow plans to support with a Shopify connection.
- **Outline:**
  1. What you are setting up (and what UGCFlow will vs. will not handle)
  2. Step 1: Use a legitimate WhatsApp Business account and recognizable number/name
  3. Step 2: Collect and record customer opt-in
  4. Step 3: Draft a non-promotional review-request template
  5. Step 4: Submit for approval and prepare for revisions
  6. Step 5: Plan replies, opt-outs and escalation
  7. Step 6: Maintain records and review template performance qualitatively
  8. Pre-launch checklist
- **Internal links:** `/whatsapp-review-collection`, `/blog/whatsapp-review-requests-after-delivery`, `/shopify-review-collection`, `/blog/whatsapp-review-request-message-examples` (once live).
- **CTA:** Join the waitlist for onboarding updates.
- **Schema:** BlogPosting, BreadcrumbList, FAQPage.
- **Truth/verification notes:** Meta/WhatsApp requirements and provider details can change; cite official WhatsApp/Meta documentation and add a “last verified” note. Do not state UGCFlow handles every step automatically; confirm sender onboarding details with the business before publishing specifics.

## Editorial standards and workflow

- **Original and accurate:** Write from the operator's problem and verified product truth. No fabricated statistics, studies, customers, quotes or competitor claims.
- **Structure:** One H1, descriptive H2s, short paragraphs, useful bullets, visible examples marked “example copy,” and FAQs whose answers exactly match any FAQPage JSON-LD.
- **Length:** Aim for the depth needed to answer the query — typically 800–1,400 words. Longer only when the topic warrants it; avoid padding.
- **Conversion:** One relevant primary landing-page link in the body or related section, 2–3 related internal links, a sidebar waitlist link and a final CTA. Never imply the product is live when it is pre-launch.
- **Media:** Use existing editorial images with illustrative captions unless original diagrams/screenshots are produced. Any product screenshot must say sample data. Avoid using real customer content without recorded permission.
- **Dates and metadata:** Set unique meta title (target roughly ≤60 characters including brand), meta description (~140–165 characters), category, reading time, published and modified dates. Update `dateModified` when substantive changes happen.
- **Technical publishing steps:** Add the post object to `blogPosts` in `src/lib/blog.ts`; the blog index, static params, metadata, sitemap and related routes derive from that data. Run `npm run lint`, `npx tsc --noEmit`, `npm run build` and `npm run seo:check`.
- **Review cadence:** Re-check WhatsApp/Meta requirements, Shopify terminology and any rules-related claims quarterly or when product capabilities change.
