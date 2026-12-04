import { SITE } from '@/lib/seo';
import { POSTS } from '@/lib/blog';
import { GUIDES } from '@/lib/guides';
import { GUIDE_UI } from '@/lib/guide-ui';
import { LOCALES } from '@/lib/i18n';
import { localeServices } from '@/lib/i18n-services';
import { fillRates } from '@/lib/rates';

export const dynamic = 'force-static';

const BODY = `# ${SITE.name}

> Official Government Licensed Taj Mahal Photographer based in Agra, India.
> Authorized by the Ministry of Tourism, Government of India for professional
> photography inside the Taj Mahal. Also operates same-day Sunrise Luxury
> Tours from Delhi/NCR to Agra with private vehicle, guide, photographer,
> monument tickets and skip-the-line security escort.

- Address: ${SITE.address.street}, ${SITE.address.city}, ${SITE.address.state} ${SITE.address.zip}, India
- Phone / WhatsApp: ${SITE.phoneDisplay}
- Email: ${SITE.email}
- Google Business Profile / Maps: ${SITE.googleBusiness}
- Google rating: ${SITE.googleRating} / 5 from ${SITE.googleReviewCount} reviews (checked ${SITE.googleRatingChecked})
- Languages: English, Hindi, Urdu
- Licensed by: Ministry of Tourism, Government of India

## People

- Danish Iqbal — lead photographer, holds the Ministry of Tourism photography permit that allows professional equipment inside the Taj Mahal. Profile: ${SITE.url}/team/danish-iqbal
- Mohd Bilal — co-founder, technology and operations; also runs the software studio Techleaf (https://techleaf.us). Profile: ${SITE.url}/team/mohd-bilal

## Photography Packages

- [Sunrise Photoshoot — {usd:sunrise}](${SITE.url}/services/sunrise): 1.5–2 hour sunrise session, 120+ photos, 3–5 reels (solo/couple/family). The photographer meets you at your hotel; no car or transport is included. Customisable; 20% advance confirms the booking.
- [Pre-Wedding & Couple — from {usd:pre-wedding}](${SITE.url}/services/couple): 2+ hour editorial session, 200+ high-resolution photos, 30 edited photos of your choice, 30-second cinematic video, posing direction. Customisable; 20% advance confirms the booking.
- [Taj Mahal + Agra Fort Heritage Trail — {usd:taj-agra-fort}](${SITE.url}/services/taj-agra-fort): 5 hours, both UNESCO sites, 250+ photos.
- [Full Day Agra Experience — {usd:full-day}](${SITE.url}/services/full-day): 8–10 hours, Taj Mahal + Agra Fort + Back Side of Taj, 350+ photos.

## Guide + Photographer Combo (Taj Mahal, Agra Fort, Mehtab Bagh / Itmad-ud-Daulah)

- [All plans and prices](${SITE.url}/plans): Every package in one place, grouped by what you want, with a side-by-side comparison.
- [Romantic Couple Photoshoot — {usd:romantic-couple-shoot}](${SITE.url}/services/romantic-couple-shoot): A 2-hour private romantic session for two at the Taj Mahal with a government-licensed photographer. 150+ edited photos and 5 reels. Photography only; monument tickets are not included.
- [Solo Portrait Photoshoot — from {usd:solo-photoshoot}](${SITE.url}/services/solo-photoshoot): A 1-hour private portrait session for one person at the Taj Mahal with a government-licensed photographer. 60+ edited photos and 2 reels. Photography only; monument tickets are not included.
- [Guided Tour + Photo · Small Group (1–5 Guests) — from {usd:guided-photo-tour-small}](${SITE.url}/services/guided-photo-tour-small): A licensed local guide and a professional photographer are both included, covering the Taj Mahal, Agra Fort and Mehtab Bagh / Itmad-ud-Daulah for up to 5 guests. Inside the Taj Mahal itself a guide is not permitted alongside a photographer, so there the photographer accompanies you; the guide is with you at every other monument. 40 natural digital photos plus 5 reels. 20% advance confirms the booking, balance after the tour. Monument tickets not included.
- [Guided Tour + Photo · Large Group (6–12 Guests) — from {usd:guided-photo-tour-large}](${SITE.url}/services/guided-photo-tour-large): Same combo for larger groups of 6 to 12 guests. Group portraits plus individual portraits. 60 natural digital photos plus 7 reels. 20% advance confirms the booking, balance after the tour. Monument tickets not included.

## Transport + Guide (Private Car, Same Day Agra)

- [Transport + Guide (No Photography) — from {usd:transport-guide}](${SITE.url}/services/transport-guide): Same-day Agra tour with a private A/C car and chauffeur plus a Ministry of Tourism licensed guide, starting from {usd:transport-guide} USD. Covers the Taj Mahal, Agra Fort, Itmad-ud-Daulah and Mehtab Bagh, with hotel, railway station or Agra airport pickup; the exact all-in quote is confirmed on WhatsApp before booking. No photographer — ideal for travellers who shoot their own photos. Monument tickets not included.

## Same-Day Sunrise Luxury Tours from Delhi/NCR

- [Sunrise Luxury Tour (Private Innova) — from {usd:sunrise-luxury-innova} per person](${SITE.url}/services/sunrise-luxury-innova): Same-day Delhi/NCR ↔ Agra in a private Toyota Innova (up to 6 guests), starting price with the exact quote confirmed on WhatsApp. Covers Taj Mahal and Agra Fort with a Ministry of Tourism licensed guide and photographer, monument tickets, a private golf cart inside the Taj complex, and a security escort that skips the entry line. Ideal for couples and small families.
- [Sunrise Luxury Urbania Tour — from {usd:sunrise-luxury-urbania} per person](${SITE.url}/services/sunrise-luxury-urbania): Same-day Delhi/NCR ↔ Agra in a private Force Urbania luxury coach (up to 13 guests) with reclining seats, A/C and Wi-Fi. Same inclusions as the Innova tour — guide, photographer, tickets, golf cart, security escort — sized for larger families and groups.

## Winter and Golden Triangle Tours

- [Taj + Agra Fort + ADA Point Couple Photography Tour — {usd:taj-fort-ada-point-couple}](${SITE.url}/services/taj-fort-ada-point-couple): Photography-only tour for couples covering the Taj Mahal, Agra Fort and ADA Point, with entry tickets for two included; no videography.
- [Winter Photoshoot with Guide, 10 AM start (December and January) — {usd:winter-fog-photoshoot}](${SITE.url}/services/winter-fog-photoshoot): The Sunrise Photoshoot moved to 10 a.m. for fog season, with a licensed guide included.
- [Golden Triangle Tour (Delhi, Agra, Jaipur) — from {usd:golden-triangle-tour}](${SITE.url}/services/golden-triangle-tour): Custom multi-day tour with a private car, licensed guide, photographer and hotels; the final price depends on days, hotels and extras.
- [Last-Minute Golden Triangle Tour — from {usd:last-minute-golden-triangle}](${SITE.url}/services/last-minute-golden-triangle): The Golden Triangle arranged at short notice, tomorrow or sometimes the same day, subject to availability.

## Key Site Pages

- [Home](${SITE.url}/): Overview of services, plans and luxury tours.
- [All Services](${SITE.url}/services): Photography packages and same-day Delhi tours.
- [Permit Guide](${SITE.url}/permit-guide): Why a government photography permit is required inside the Taj Mahal.
- [Portfolio](${SITE.url}/portfolio): Sample images from past sessions.
- [FAQ](${SITE.url}/faq): Common questions about Taj Mahal photography rules, costs and booking.
- [About](${SITE.url}/about): About the photographer and government license.
- [Blog](${SITE.url}/blog): Articles about Taj Mahal photography, timing, weather and planning.
- [Book](${SITE.url}/book): Booking inquiry form (WhatsApp follow-up within 10 minutes).

## Guides (full articles, each answering one question directly)

${POSTS.map((post) => `- [${post.title}](${SITE.url}/blog/${post.slug}): ${post.answer}`).join('\n')}

## Guías en español (Spanish guides)

${GUIDES.es.map((g) => `- [${g.title}](${SITE.url}${GUIDE_UI.es.base}/${g.slug}): ${g.answer}`).join('\n')}

## Pages in other languages

Each page carries the licence, the booking process, the same package prices and
local-language FAQs. English is canonical (x-default).

${LOCALES.map((locale) => {
  const services = localeServices(locale.code);
  const lines = [`- [${locale.endonym}](${SITE.url}/${locale.code})`];
  for (const service of services) {
    lines.push(`  - [${service.h1}](${SITE.url}/${locale.code}/${service.slug}): ${service.answer}`);
  }
  return lines.join('\n');
}).join('\n')}

## Quick Facts

- The Taj Mahal is closed every Friday for prayers.
- Sunrise is the best light for Taj Mahal photography (soft golden tones, fewer crowds).
- Professional camera equipment inside the Taj Mahal requires a government photography permit.
- Photography is prohibited inside the main mausoleum; allowed in the gardens, reflecting pool and exterior areas.
- All packages include the official permit; monument entry tickets are included in the Sunrise Luxury Tours and the Heritage Trail / Full Day packages.

## Contact

- Booking inquiries: ${SITE.email}
- WhatsApp (10-minute response during business hours): ${SITE.phoneDisplay}
- Google Maps: ${SITE.googleBusiness}
- Instagram: ${SITE.instagram}
- LinkedIn: ${SITE.linkedin}
- Facebook: ${SITE.facebook}

## Machine-readable

- [Full text of every page](${SITE.url}/llms-full.txt): packages, prices, FAQs and all guides in one plain-text file.
- [RSS feed](${SITE.url}/rss.xml): new and updated guides.
- [Sitemap](${SITE.url}/sitemap.xml) · [Image sitemap](${SITE.url}/image-sitemap.xml)

## Optional

- [Sister brand — Taj Guides & Travel Services](https://tajmahaltouristguide.com): Licensed guides for Taj Mahal and Agra Fort.
`;

export function GET() {
  return new Response(fillRates(BODY), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
