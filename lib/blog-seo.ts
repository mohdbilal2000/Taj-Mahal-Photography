/**
 * Search-result wording for the articles Search Console shows people already
 * find: the headline stays as written for the page, while the title and
 * description Google displays are written to the question people typed and
 * kept inside what Google shows without cutting (about 60 and 155 characters).
 * Keyed by slug and merged into POSTS in lib/blog.ts.
 */
export const SEO: Record<string, { seoTitle: string; seoDescription: string }> = {
  'what-to-wear-taj-mahal-photoshoot': {
    seoTitle: 'What to Wear to the Taj Mahal: Best Colours & Dress Code',
    seoDescription:
      'The best colours to wear for Taj Mahal photos, what to avoid against white marble, and the dress code. From a licensed Taj Mahal photographer.',
  },
  'taj-mahal-photographer-cost': {
    seoTitle: 'Taj Mahal Photographer Cost 2026: Real Prices from {usd:guided-photo-tour-small}',
    seoDescription:
      'What a Taj Mahal photographer costs in 2026: sessions from {usd:min} to {usd:max}, what is included, and the extras that raise a cheap quote.',
  },
  'pre-wedding-shoot-taj-mahal-permission': {
    seoTitle: 'Is a Pre-Wedding Shoot Allowed at the Taj Mahal? 2026 Answer',
    seoDescription:
      'Is a pre-wedding shoot banned at the Taj Mahal? What is allowed, what needs a permit, and how a normal couple session works with a licensed photographer.',
  },
  'jaipur-to-agra-taj-mahal-photo-trip': {
    seoTitle: 'Jaipur to Taj Mahal Distance: 240 km, 4–5 Hours by Road',
    seoDescription:
      'Jaipur to Agra is about 240 km: 4–5 hours by road, roughly 4 by the fastest train. When to leave, where to stop, and how to reach the Taj for sunrise.',
  },
  'taj-mahal-tickets-timings-gates': {
    seoTitle: 'Taj Mahal Ticket Price 2026: Timings, Gates & Entry Fee',
    seoDescription:
      'Taj Mahal ticket price for Indians and foreigners, the real opening time at sunrise, which gate to use, and the extra mausoleum ticket most visitors miss.',
  },
  'how-to-check-taj-mahal-photographer-licensed': {
    seoTitle: 'How to Check a Taj Mahal Photographer Is Licensed',
    seoDescription:
      'We found no public register. The questions to ask and the ID card to see before you pay a Taj Mahal photographer, and what happens at security if not.',
  },
  'taj-mahal-photoshoot-in-winter-fog-tips': {
    seoTitle: 'Taj Mahal Photoshoot in Winter: Fog Tips and Start Time',
    seoDescription:
      'Sunrise in Agra is about 7 a.m. in December and January. Why a winter Taj Mahal photoshoot should start after 7, what to wear in fog and a plan for a foggy morning.',
  },
  'why-not-hire-a-random-photographer-at-the-taj-mahal': {
    seoTitle: 'Why Not Hire a Random Photographer at the Taj Mahal',
    seoDescription:
      'You get one morning at the Taj Mahal. What can go wrong with an unchecked photographer, the permit and gate rules, and what to compare before you pay.',
  },
  'taj-mahal-photoshoot-for-american-travelers': {
    seoTitle: 'Taj Mahal Photoshoot for American Travelers: Visa and Booking',
    seoDescription:
      'Indian e-Visa, time difference and prices in US dollars for Americans booking a professional Taj Mahal photoshoot. How to plan it, step by step.',
  },
  'taj-mahal-photoshoot-for-canadian-travelers': {
    seoTitle: 'Taj Mahal Photoshoot for Canadian Travelers: Passport and Planning',
    seoDescription:
      'What Canada and India ask of you: e-Visa, passport, e-Arrival Card, plus prices in US dollars for a professional Taj Mahal photoshoot.',
  },
  'taj-mahal-photoshoot-for-australian-travelers': {
    seoTitle: 'Taj Mahal Photoshoot for Australians: Summer Holiday Fog Plan',
    seoDescription:
      'Australian school holidays fall in Agra fog season. How to plan a Taj Mahal photoshoot around the e-Visa, the time difference and the December fog.',
  },
};
