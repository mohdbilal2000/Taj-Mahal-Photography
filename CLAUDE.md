# Taj Mahal Photography — working notes for Claude

Site: https://www.tajmahalphotography.com (Next.js App Router, Vercel deploys `main` automatically).

## Rules that are easy to break

- **Prices are never typed.** Every rate comes from `lib/packages.json`. In text use tokens
  (`{usd:sunrise}`, `{inr:sunrise}`, `{both:sunrise}`, `{usd:min}`, see `lib/rates.ts`); in code use
  `usdOf('id')`. Run `npm run check:rates` before committing.
- **Facts about the business live in one place:** `lib/seo.ts` (`SITE`, `DELIVERY`), `lib/team.ts`,
  `lib/packages.json`. Read them; do not restate them from memory.
- **Monument facts change** (ticket fees, timings, rules). Check the official source before writing one
  and add it to `lib/blog-sources.ts`.
- **Before pushing:** `./node_modules/.bin/tsc --noEmit` and `npm run build`. After a deploy that adds
  or changes pages: `node scripts/indexnow.mjs /path /path`.
- The owner is not a developer, reads on a phone and **does not open files**. Never answer with "see
  file X". Reply in short, plain Hinglish; say what changed and what they have to do themselves, and
  write out in the message any text they need to paste.
- **Changing a photo means changing it everywhere.** When the owner asks to swap a photo, replace every
  use, not only the card they pointed at. Before editing, `grep -rn "<old path>" app components lib scripts`
  and check these places: `lib/images.ts` (plan card images), `lib/gallery.ts` (portfolio, with alt text),
  `lib/team.ts`, `lib/seo.ts` (schema images), `lib/blog.ts` and `lib/blog-world.ts` (`image` and
  `imageAlt`), `components/LuxuryTours.tsx`, `components/ServicesOverview.tsx`, `app/page.tsx`. Some files
  show the same scene under another name (`public/photos/guided-photo-tour-small.jpg` is the same scene as
  the old `gallery/13.jpg`), so look at the picture, not just the filename. Save the new photo under a
  **new filename** (the next free number in `public/photos/gallery/`) so cached copies are not served, and
  rewrite the alt text to describe the new picture. Afterwards grep again to prove the old path is gone,
  build, and tell the owner every place that changed. Do not delete the old file unless asked.
- **Markets: international only** (USA, Canada, UK/Europe, Mexico and Latin America). Nothing is built
  to attract the Indian domestic market: no Hindi content, no rupee prices in titles or descriptions.
  Details in `marketing/site.md`, Markets.

## Marketing

The marketing team is set up in this repo:

- `marketing/README.md` — how the system works (for Claude; the owner does not read it).
- `marketing/brand.md` — positioning, voice and the lines we do not cross. Read it before writing
  anything that a customer, a platform or another website will see.
- `.claude/skills/` — the commands (`/marketing-team`, `/marketing-autopilot`, `/marketing-onboard`,
  `/ai-visibility-check`, `/gsc-review`, `/new-guide`). Three scheduled tasks run the autopilot.
- `.claude/agents/` — the specialists those commands hand work to.
- `marketing/log.md` — append one dated line for every piece of marketing work done.

Anything that leaves the repo (an email, a review reply, a listing, a social post) is **drafted for the
owner to send**. Never send, post or submit on the owner's behalf without being asked in that message.
