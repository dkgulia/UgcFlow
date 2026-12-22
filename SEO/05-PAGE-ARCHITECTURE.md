# 05 — Page Architecture and Internal Linking

## URL inventory (public, indexable)

| URL | Page type | Primary purpose | Index / canonical | Primary CTA |
| --- | --- | --- | --- | --- |
| `/` | Homepage / brand hub | Explain UGCFlow's planned value, establish pre-launch trust, route to solutions | Index; self-canonical | Join the early-access list |
| `/shopify-review-collection` | Commercial landing page | Shopify review collection workflow | Index; self-canonical | Join the early-access list |
| `/whatsapp-review-collection` | Commercial landing page | WhatsApp-first request workflow and prerequisites | Index; self-canonical | Join the early-access list |
| `/ugc-collection-platform` | Commercial landing page | Photo, video and written review collection | Index; self-canonical | Join the early-access list |
| `/solutions/beauty-skincare` | Vertical landing page | Beauty/skincare-specific use case and prompts | Index; self-canonical | Join the early-access list |
| `/blog` | Blog hub | Organise practical guides and introduce topic clusters | Index; self-canonical | Read foundational guide / waitlist |
| `/blog/how-to-collect-product-reviews-on-shopify` | Article | Broad post-delivery review workflow | Index; self-canonical | Join the waitlist |
| `/blog/how-to-collect-photo-and-video-reviews-on-shopify` | Article | Photo and video review how-to | Index; self-canonical | Join the waitlist |
| `/blog/whatsapp-review-requests-after-delivery` | Article | WhatsApp request timing, templates and compliance | Index; self-canonical | Join the waitlist |
| `/blog/how-to-collect-ugc-for-d2c-brands` | Article | UGC collection strategy for small teams | Index; self-canonical | Join the waitlist |
| `/blog/skincare-product-reviews-guide` | Article | Skincare-specific review prompts and responsible claims | Index; self-canonical | Join the waitlist |
| `/privacy` | Legal | Privacy policy for pre-launch website | Index; self-canonical | Contact / waitlist |
| `/terms` | Legal | Terms for pre-launch website | Index; self-canonical | Contact / waitlist |

## Non-index / non-sitemap routes

| Route | Handling | Reason |
| --- | --- | --- |
| `/login` | `noindex, follow` meta; disallowed in robots; excluded from sitemap; returns 200 | Workspace access is invite-only; no organic value. |
| `/api/waitlist` | Disallowed in robots; API route | Form backend; not a page. |
| Unknown routes | Styled 404 response | Verified in checks; no soft 404s. |

## Canonical and domain policy

- **Current canonical origin:** `https://ugcflow.nexoraagent.online` (default in `site.url`, overridable by `NEXT_PUBLIC_SITE_URL` at build time).
- Every sitemap page outputs an absolute self-referencing canonical on that origin.
- `robots.txt` references `${site.url}/sitemap.xml` and sets `Host` to the origin.
- `https://ugcflow.in` is not used for canonical, OG or sitemap URLs. If the business later moves to that domain, do not simply swap strings: follow the migration checklist in `SEO/08-TECHNICAL-SEO.md` (301 redirects from the old host, GSC change of address, internal link sweep, updated env var, sitemap resubmission).
- Only one canonical host should be indexable. Avoid serving the same content with `www` and non-`www` or on both domains without 301s.

## Internal linking map

**Global header:** Product → `/#product`; How it works → `/#how-it-works`; Review collection → `/shopify-review-collection`; Blog → `/blog`; Waitlist CTA opens the dialog.

**Global footer — Product:** Shopify review collection, WhatsApp review collection, UGC collection platform, Beauty and skincare reviews, How it works, Product features.
**Global footer — Company:** Blog, FAQ, Join the waitlist, Contact, Log in.
**Global footer — Legal:** Privacy policy, Terms of use.

**Homepage feature cards:** WhatsApp automation → `/whatsapp-review-collection`; Review collection → `/shopify-review-collection`; Photo/video UGC → `/ugc-collection-platform`; Dashboard → `/shopify-review-collection`.

**Landing pages:** each page links to three other pages/articles in its “Explore further” section and links to `/blog` in the final CTA. The workflow section anchors locally as `#workflow`; header “How it works” continues to point to `/#how-it-works` so it is never broken on inner pages.

**Blog hub:** featured article, all guides, four solution cards, waitlist CTA.

**Articles:** key takeaways sidebar with waitlist link; related links (two solution pages + related guide); back to blog; final waitlist CTA.

**Breadcrumbs:** visible on all landing pages, blog hub, articles and legal pages; mirrored in BreadcrumbList JSON-LD.

## Page templates (implemented)

### Commercial landing page template
Fields: eyebrow, supporting status line (“Early access · In active build”), H1 with accent word, intro, primary CTA (waitlist), secondary CTA (`#workflow`), illustrative product preview with sample-data note, problem section (3 cards), workflow steps (4 numbered steps), features (4 cards), prerequisites (4 items in dark panel), audience (3 cards), FAQ (6 items, matching FAQPage schema), related links (4), final CTA. Every landing page uses the same design system but has unique copy, examples and FAQs.

### Blog article template
Fields: category, reading time, H1, excerpt, author (UGCFlow Editorial), published/updated dates, featured editorial image with “illustrative” caption, key takeaways and waitlist sidebar, structured sections with paragraphs/bullets and optional labelled example message block, FAQ section, related links, back-to-blog link, final CTA. Article pages use `BlogPosting`, `BreadcrumbList` and `FAQPage` schema.

## Pages deliberately not created yet

| Idea | Why deferred | When to add |
| --- | --- | --- |
| `/pricing` | Pricing is not announced. A pricing page would either be empty or invent numbers. | When pilot/commercial terms are approved. |
| Competitor comparison pages | Product is pre-launch and competitor facts/pricing are not independently verified. | After launch, with dated evidence and legal review. |
| `/about` / founders | No verified founder story, team details or company registration supplied; avoid generic filler. | When verified company story and trust assets exist. |
| Separate `/photo-video-reviews` page | Would cannibalise `/ugc-collection-platform` and the photo/video article before enough demand is proven. | Only if Search Console shows distinct commercial intent and unique content can be written. |
| Location pages | No physical locations or local-search evidence. | Not planned. |
| `/shopify-review-app` alias | Duplicates `/shopify-review-collection` intent. | Prefer optimising the existing URL; consider redirect only if a stronger canonical URL strategy is approved. |
