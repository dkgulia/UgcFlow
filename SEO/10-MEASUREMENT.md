# 10 — Measurement and Analytics Setup

## Current state

- No Google Search Console, Bing Webmaster Tools, GA4, Microsoft Clarity or other analytics property was connected or verifiable during this review.
- No baseline exists for impressions, clicks, rankings, indexed pages, Core Web Vitals, waitlist conversion rate or lead quality. Do not present targets as historical facts.
- The site has an optional metadata verification hook: set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and/or `NEXT_PUBLIC_BING_SITE_VERIFICATION` in the deployment environment to emit verification meta tags (DNS verification also works).
- No analytics script was installed, so privacy/legal copy was not silently changed. Before adding GA4 or any third-party tag, review `src/app/privacy/page.tsx` and add required cookie/consent disclosures for your market.

## Recommended setup checklist (manual, after deploy)

1. **Deploy the updated site** to `https://ugcflow.nexoraagent.online`.
2. **Google Search Console:** add a Domain property (DNS TXT verification preferred) or URL-prefix property; verify; submit `https://ugcflow.nexoraagent.online/sitemap.xml`; inspect `/`, the four landing pages, `/blog`, five articles and legal pages; use URL Inspection “Request indexing” sparingly for priority pages only. Check Page indexing and Core Web Vitals reports after data accumulates.
3. **Bing Webmaster Tools:** add/verify the domain (or import from GSC); submit the sitemap; optionally set `NEXT_PUBLIC_BING_SITE_VERIFICATION` and redeploy. Enable IndexNow only if the deployment pipeline supports it and you want rapid change notifications.
4. **GA4 (if approved):** create a property, install via a lightweight script after privacy/consent review, set the production domain as data stream, and avoid recording PII (names, emails, phone numbers, WhatsApp numbers, order data) in event names, parameters or URLs.
5. **Privacy alignment:** update the privacy policy to name any analytics/cookie providers and add a consent mechanism if required for your audience. The current legal text describes only the pre-launch waitlist website.
6. **Rank/query baseline:** use GSC query data after indexing rather than buying claims from third-party estimates. If a keyword tool is available, record actual volume/difficulty in `SEO/04-KEYWORD-STRATEGY.md` with source and date.
7. **Lead quality loop:** when early-access brands are onboarded, annotate leads with source/landing page and optional category/order-volume info obtained with consent. Do not add invasive form fields just for attribution.

## Event architecture (recommended before analytics install)

| Event | Trigger | Suggested parameters (non-PII) | Why |
| --- | --- | --- | --- |
| `waitlist_cta_click` | Any anchor/button that opens the waitlist dialog or scrolls/navigates to the form | `cta_location` (`header`, `hero`, `landing_hero`, `landing_footer`, `blog_sidebar`, `blog_footer`, `footer`, `faq`), `page_path`, `page_type` (`home`, `landing`, `blog`, `article`) | Shows which page templates and placements drive intent. |
| `waitlist_dialog_open` | Waitlist dialog becomes visible | `page_path`, `page_type` | Distinguishes dialog opens from raw clicks (clicks can be duplicated by multiple handlers). |
| `waitlist_form_start` | First input change in any waitlist field | `page_path` | Optional drop-off signal; do not log field values. |
| `waitlist_submit_attempt` | User submits the waitlist form | `page_path` | Measures submit intent vs API result. |
| `generate_lead` / `waitlist_signup_success` | API returns success (client callback) and/or server-side measurement | `page_path` | Primary conversion; mark as key event/conversion in GA4. Do not send name/email. |
| `waitlist_signup_error` | API returns validation/network error | `error_code` / generic reason | Helps diagnose failures without capturing message contents. |
| `outbound_click` | Mailto/contact link click | `link_type` (`email`) | Optional contact intent signal. |

Implementation notes:
- Capture UTM parameters (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`) on landing and persist to the waitlist submission (server-side/CRM), not as PII in GA.
- Prefer one conversion definition (`waitlist_signup_success`) for reporting; keep click events as leading indicators.
- Do not fire duplicate conversion events from both client and server unless deduplicated.
- Add tracking only through a small dedicated component/module after consent review; keep the waitlist API schema/validation untouched.

## Dashboard and KPIs

**Leading indicators (weekly after launch)**
- Pages indexed / discovered; sitemap errors; 404s and server errors.
- GSC impressions, clicks, CTR and average position by query cluster (A Shopify, B WhatsApp, C UGC/photo-video, D skincare, E operations, F brand).
- Waitlist CTA clicks by page template and CTA location; dialog open → submit attempt → success funnel.
- Core Web Vitals status (once CrUX data exists).

**Lagging indicators (monthly/quarterly)**
- Qualified waitlist signups (definition agreed with business, e.g. Shopify brand fit, category, order volume) and onboarding acceptance rate.
- Content-assisted signups (if attribution is available without overstating causality).
- Post-launch product outcomes only once real customers use the product with permission (e.g. reviews/feedback collected). Never imply these exist before launch.

**Report template**

| Period | Indexed pages | Impressions | Clicks | CTR | Waitlist signups | Qualified leads | Top query/cluster | Notes / action |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- | --- |

## Guardrails

- Do not invent baselines, benchmarks or lift percentages. If you set targets, label them as goals based on after-launch data, not as observed performance.
- Review GSC queries monthly and map them to clusters in `SEO/04-KEYWORD-STRATEGY.md`; create/retire content based on actual query data.
- Avoid keyword-stuffed meta titles and pages; the validation script's length warnings are heuristics, not ranking guarantees.
- Keep measurement privacy-safe, especially for an India-focused audience: no WhatsApp numbers, emails, names or order details in analytics URLs/events.
