# UGCFlow

The marketing site for UGCFlow, an India-first Shopify product in development
that will turn delivered orders into WhatsApp review requests, customer photos
and video UGC.

Built with Next.js 16 (App Router), TypeScript, Tailwind CSS 4 and Lucide.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). If port 3000 is busy, Next
will print the port it chose.

Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint
npx tsc --noEmit  # type check
```

## The waitlist

The form posts JSON to `POST /api/waitlist`:

```json
{
  "name": "Ananya Sharma",
  "email": "ananya@brand.com",
  "brand": "Brand",
  "storeUrl": "brand.myshopify.com",
  "website": ""
}
```

The route validates and normalises the fields, includes a hidden honeypot, and
forwards valid submissions to `WAITLIST_WEBHOOK_URL`. If the variable is missing,
nothing is stored and the form shows an honest fallback email address.

### Connect Google Sheets

`scripts/google-sheets-waitlist.gs` is a ready-to-deploy Apps Script receiver.
It adds each signup to a `Signups` tab, updates the row when the same email is
submitted again, and keeps a `Summary` tab with the counts.

1. Create a Google Sheet, for example `UGCFlow waitlist`.
2. Open **Extensions > Apps Script**.
3. Replace the placeholder code with the contents of
   `scripts/google-sheets-waitlist.gs` and save.
4. In **Project Settings**, set the time zone to `Asia/Kolkata`.
5. Run the `setup` function once and approve the permissions. This creates the
   `Signups` and `Summary` tabs.
6. Deploy with **Deploy > New deployment > Web app**:
   - **Execute as:** Me
   - **Who has access:** Anyone
7. Copy the Web app URL. It ends in `/exec`.
8. Create `.env.local` from `.env.example` and set:

   ```bash
   WAITLIST_WEBHOOK_URL="https://script.google.com/macros/s/.../exec"
   ```

9. Restart the dev server so Next.js reads the new variable.
10. Submit the form once and confirm a row appears in `Signups`.

To see how many people joined, open the `Summary` tab. It shows total people,
new signups today, new signups in the last 7 days, the first signup and the
latest activity. The `Signups` tab holds the full list in a spreadsheet you can
open on desktop or in the Google Sheets mobile app.

For production, add `WAITLIST_WEBHOOK_URL` to the hosting provider's environment
variables, then redeploy. For example, Vercel: **Project Settings > Environment
Variables**.

### Test locally

With the dev server running and `WAITLIST_WEBHOOK_URL` configured:

```bash
curl -X POST http://localhost:3000/api/waitlist \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Founder","email":"test@example.com","brand":"Test Brand","storeUrl":"test.myshopify.com","website":""}'
```

A successful response looks like `{"ok":true,...}`. Delete the test row from the
sheet afterwards. Submitting the same email again updates that row instead of
adding a duplicate.

### Access and privacy

- The sheet contains personal details. Share it only with people who need it.
- The Apps Script URL is unlisted, not authenticated. Do not publish it.
- For extra protection, set `SHARED_SECRET` in the Apps Script and the same
  value as `WAITLIST_WEBHOOK_TOKEN` in the environment. The route then sends the
  token in the request body, and the script rejects requests without it.
- **Without `WAITLIST_WEBHOOK_URL`, no submissions are stored.** The form returns
  a clear `NOT_CONFIGURED` response and offers `hello@ugcflow.in` as the
  fallback. This is intentional: the preview never pretends a signup was saved.

Any backend can receive the webhook, not only Google Sheets. It should return a
2xx response with `{"ok":true}` when the signup is accepted. If it returns
`{"ok":false}`, the form shows an error instead of a false success.

### Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `WAITLIST_WEBHOOK_URL` | Yes, to store signups | HTTPS endpoint that receives new signups |
| `WAITLIST_WEBHOOK_TOKEN` | No | Optional shared secret for the endpoint |

## Honesty rules

This site is for a pre-launch product. Please keep it that way when editing:

- Sample reviews, names, conversations and dashboard numbers are labelled
  “Illustrative”, “Sample” or “Sample data”. They are fictional.
- There are no invented testimonials, customer logos, revenue figures or
  performance claims.
- “Core product · in build” and “Planned · not yet available” are kept separate.
- UGCFlow is independent. It is not endorsed by Shopify or WhatsApp, and the
  footer and Shopify section say so.
- Photography is licensed editorial imagery from Unsplash, not AI-generated and
  not presented as real customer UGC.

## Structure

```
src/app/                 routes: home, login, privacy, terms, 404, API, SEO
src/components/marketing sections and shared page furniture
src/components/mockups   HTML/CSS product, phone and workflow mockups
src/components/forms     waitlist form with validation and states
src/components/ui        buttons, logo, reveal, image fallback
src/lib/content.ts       image credits/fallbacks, navigation, site details
src/lib/waitlist.ts      shared validation used by form and API route
```

The site intentionally uses hand-built HTML/CSS mockups rather than product
screenshots, so every interface can evolve with the product.

## Images and fonts

- Photography: [Unsplash](https://unsplash.com). Credits are recorded in
  `src/lib/content.ts`. Remote images use `next/image` with local fallbacks in
  `public/images/` so the page still works if Unsplash is unreachable.
- Body and mono type: [Geist](https://vercel.com/font) via the `geist` package.
- Display serif: Instrument Serif, self-hosted in `public/fonts/`.

## Deployment

Deploy to any platform that supports Next.js 16. Set `WAITLIST_WEBHOOK_URL` (and
optionally `WAITLIST_WEBHOOK_TOKEN`) in the environment, then run the standard
build. Update `site.url` in `src/lib/content.ts` if the production domain
changes.

## Legal pages

`/privacy` and `/terms` describe the current pre-launch site accurately: no
accounts, no payments, a waitlist, illustrative previews and an independent
product. They are a starting point, not a substitute for legal review before
launch.
