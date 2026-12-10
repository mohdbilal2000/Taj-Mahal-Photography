import { planById } from './plans';

/**
 * The portfolio.
 *
 * Every frame is tied to the package that produced it. A gallery that is only
 * a wall of pictures asks the visitor to do the work of imagining what they
 * would be buying; tying each photograph to a package and a price turns the
 * portfolio into the shortest path to a booking.
 */
export type GalleryImage = {
  src: string;
  alt: string;
  /** Plan id from lib/plans.ts — what a guest would book to get this shot. */
  planId: string;
  /** Where it was taken, shown under the photograph in the lightbox. */
  place: string;
  /** Tall frames earn a double-height tile in the mosaic. */
  portrait?: boolean;
  /** The strongest frames lead and get a wider tile. */
  feature?: boolean;
};

export const GALLERY: GalleryImage[] = [
  { src: '/photos/gallery/05.jpg', alt: 'A couple photographed on the lawns with the Taj Mahal behind them', planId: 'romantic-couple-shoot', place: 'Taj Mahal, south lawns', feature: true },
  { src: '/photos/gallery/11.jpg', alt: 'A couple silhouetted in the great gateway arch, reflected in the water below', planId: 'romantic-couple-shoot', place: 'The great gate', portrait: true },
  { src: '/photos/gallery/16.jpg', alt: 'A guest in a red saree beside the reflecting pool at the Taj Mahal', planId: 'sunrise', place: 'The reflecting pool', portrait: true },
  { src: '/photos/gallery/41.jpg', alt: 'A couple in purple outfits with their ASI-approved photographer, who wears his identity card, in front of the Taj Mahal', planId: 'guided-photo-tour-small', place: 'Taj Mahal gardens' },
  { src: '/photos/gallery/04.jpg', alt: 'A couple in the red sandstone colonnade at Agra Fort', planId: 'taj-agra-fort', place: 'Agra Fort colonnade', feature: true },
  { src: '/photos/gallery/07.jpg', alt: 'A couple in traditional dress photographed in front of the Taj Mahal', planId: 'romantic-couple-shoot', place: 'Central walkway' },
  { src: '/photos/gallery/01.jpg', alt: 'A group of guests in saris walking together at the monument', planId: 'guided-photo-tour-large', place: 'The terrace' },
  { src: '/photos/gallery/08.jpg', alt: 'A couple sharing a moment on a bench with the Taj Mahal behind', planId: 'romantic-couple-shoot', place: 'Diana bench', portrait: true },
  { src: '/photos/gallery/12.jpg', alt: 'Guests photographed with their guide in front of the Taj Mahal', planId: 'guided-photo-tour-small', place: 'Taj Mahal gardens' },
  { src: '/photos/gallery/02.jpg', alt: 'The Taj Mahal mirrored in the central reflecting pool at first light', planId: 'transport-guide', place: 'The reflecting pool' },
  { src: '/photos/gallery/15.jpg', alt: 'A couple standing together at the end of the reflecting pool', planId: 'romantic-couple-shoot', place: 'The reflecting pool', portrait: true },
  { src: '/photos/gallery/17.jpg', alt: 'A couple posed hand in hand on the marble walkway', planId: 'romantic-couple-shoot', place: 'Central walkway', portrait: true },
  { src: '/photos/gallery/03.jpg', alt: 'A solo guest photographed beside the reflecting pool', planId: 'sunrise', place: 'The reflecting pool', portrait: true },
  { src: '/photos/romantic-couple-shoot.jpg', alt: 'A couple in cream outfits leaning on the carved red sandstone beside the Taj Mahal', planId: 'romantic-couple-shoot', place: 'Beside the Taj Mahal', portrait: true },
  { src: '/photos/gallery/22.jpg', alt: 'A smiling couple in cream outfits seated together on red sandstone steps', planId: 'romantic-couple-shoot', place: 'The sandstone steps', portrait: true },
  { src: '/photos/gallery/23.jpg', alt: 'A couple seated on the red sandstone steps looking away, her head against his shoulder', planId: 'romantic-couple-shoot', place: 'The sandstone steps', portrait: true },
  { src: '/photos/gallery/24.jpg', alt: 'A couple seated on the steps of an inlaid red sandstone gateway, looking at each other', planId: 'romantic-couple-shoot', place: 'The red sandstone gateway', portrait: true },
  { src: '/photos/gallery/25.jpg', alt: 'A man kissing his partner on the forehead on the sandstone steps', planId: 'romantic-couple-shoot', place: 'The sandstone steps', portrait: true },
  { src: '/photos/solo-photoshoot.jpg', alt: 'A solo traveller in cream traditional dress with hands together at the reflecting pool, the Taj Mahal behind', planId: 'solo-photoshoot', place: 'The reflecting pool', portrait: true },
  { src: '/photos/gallery/20.jpg', alt: 'A solo guest in traditional dress in the Taj Mahal gardens, hands raised in prayer', planId: 'solo-photoshoot', place: 'Taj Mahal gardens', portrait: true },
  { src: '/photos/gallery/21.jpg', alt: 'A solo guest in an embroidered cream wrap smiling in front of the Taj Mahal marble', planId: 'solo-photoshoot', place: 'Taj Mahal gardens', portrait: true },
  { src: '/photos/gallery/19.jpg', alt: 'A young boy smiling on the red sandstone terrace with the Taj Mahal behind him', planId: 'guided-photo-tour-small', place: 'The marble terrace' },
  { src: '/photos/gallery/18.jpg', alt: 'A couple photographed on the lawns with the Taj Mahal behind them', planId: 'sunrise', place: 'Taj Mahal gardens' },
  { src: '/photos/gallery/06.jpg', alt: 'A couple close together with the dome of the Taj Mahal behind them', planId: 'romantic-couple-shoot', place: 'The west lawn' },
  { src: '/photos/gallery/09.jpg', alt: 'A couple posed at the reflecting pool, the Taj Mahal centred behind', planId: 'romantic-couple-shoot', place: 'The reflecting pool', portrait: true },
  { src: '/photos/gallery/14.jpg', alt: 'A guest photographed in the Taj Mahal gardens in the late afternoon', planId: 'sunrise', place: 'Taj Mahal gardens', portrait: true },
  { src: '/photos/gallery/10.jpg', alt: 'A couple photographed on the marble platform at the Taj Mahal', planId: 'sunrise', place: 'The marble platform', portrait: true },
  { src: '/photos/gallery/26.jpg', alt: 'A young boy in a dinosaur T-shirt smiling in front of the Taj Mahal', planId: 'sunrise', place: 'The marble terrace', portrait: true },
  { src: '/photos/gallery/27.jpg', alt: 'Three boys smiling together in front of the Taj Mahal', planId: 'sunrise', place: 'The marble terrace', portrait: true },
  { src: '/photos/gallery/28.jpg', alt: 'Three boys standing side by side with the Taj Mahal dome behind them', planId: 'sunrise', place: 'The marble terrace', portrait: true },
  { src: '/photos/gallery/30.jpg', alt: 'A boy with arms folded on the red sandstone terrace, minarets rising on either side of the Taj Mahal', planId: 'sunrise', place: 'The red sandstone terrace' },
  { src: '/photos/gallery/29.jpg', alt: 'A boy in an orange T-shirt standing on the terrace beneath the tall minarets of the Taj Mahal', planId: 'sunrise', place: 'The red sandstone terrace' },
  { src: '/photos/gallery/31.jpg', alt: 'A bride in a red and gold embroidered lehenga seated on the terrace with the Taj Mahal behind', planId: 'solo-photoshoot', place: 'The Great Gate terrace' },
  { src: '/photos/gallery/32.jpg', alt: 'A bride in a red embroidered lehenga seen from behind, looking towards the Taj Mahal and its reflecting pool', planId: 'solo-photoshoot', place: 'The Great Gate terrace', portrait: true },
  { src: '/photos/gallery/33.jpg', alt: 'A bride in bridal jewellery and a red lehenga raising her hand to the light, the Taj Mahal behind', planId: 'solo-photoshoot', place: 'The Great Gate terrace' },
  { src: '/photos/gallery/37.jpg', alt: 'A bride in a red lehenga seated on a sandstone bench, the Taj Mahal framed behind her', planId: 'solo-photoshoot', place: 'Taj Mahal gardens', portrait: true },
  { src: '/photos/gallery/38.jpg', alt: 'A bride in a red and gold lehenga seated with her long train spread across the terrace, the Taj Mahal behind', planId: 'solo-photoshoot', place: 'Taj Mahal gardens' },
  { src: '/photos/gallery/34.jpg', alt: 'Two women in pink and red lehengas posing together with the Taj Mahal and reflecting pool behind', planId: 'sunrise', place: 'The Great Gate terrace', portrait: true },
  { src: '/photos/gallery/36.jpg', alt: 'Two women in embroidered lehengas posing back to back in front of the Taj Mahal', planId: 'sunrise', place: 'The Great Gate terrace', portrait: true },
  { src: '/photos/gallery/35.jpg', alt: 'Two women in pink and red bridal outfits laughing together in front of the Taj Mahal', planId: 'sunrise', place: 'The Great Gate terrace' },
  { src: '/photos/gallery/39.jpg', alt: 'A couple in a black sherwani and a golden lehenga standing in the red sandstone colonnade', planId: 'romantic-couple-shoot', place: 'The red sandstone colonnade' },
  { src: '/photos/gallery/40.jpg', alt: 'A couple in a black sherwani and a golden lehenga looking at each other with the Taj Mahal in morning haze behind', planId: 'romantic-couple-shoot', place: 'Taj Mahal gardens' },
  { src: '/photos/tanga-ride.jpg', alt: 'Two men seated in a lit-up, flower-decorated tanga carriage at night in Agra', planId: 'sunrise', place: 'An optional tanga ride' },
];

/** The packages that actually appear in the gallery, in the order shown. */
export const GALLERY_FILTERS = [
  { id: 'all', label: 'Everything' },
  { id: 'sunrise', label: 'Sunrise session' },
  { id: 'romantic-couple-shoot', label: 'Romantic couple' },
  { id: 'solo-photoshoot', label: 'Solo portrait' },
  { id: 'guided-photo-tour-small', label: 'Guide + photo' },
  { id: 'taj-agra-fort', label: 'Agra Fort' },
] as const;

/** Guide + photo covers both group sizes; Agra Fort covers the longer days. */
const FILTER_MATCHES: Record<string, string[]> = {
  'guided-photo-tour-small': ['guided-photo-tour-small', 'guided-photo-tour-large'],
  'taj-agra-fort': ['taj-agra-fort', 'full-day', 'transport-guide'],
};

export function matchesFilter(image: GalleryImage, filter: string): boolean {
  if (filter === 'all') return true;
  return (FILTER_MATCHES[filter] ?? [filter]).includes(image.planId);
}

export function planFor(image: GalleryImage) {
  return planById(image.planId);
}
