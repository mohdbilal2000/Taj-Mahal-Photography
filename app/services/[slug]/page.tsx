import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StickyWhatsApp from '@/components/StickyWhatsApp';
import MobileActionBar from '@/components/MobileActionBar';
import ContactForm from '@/components/ContactForm';
import Price from '@/components/Price';
import QuickBook from '@/components/QuickBook';
import TajGuideNotice from '@/components/TajGuideNotice';
import GuideAddOn from '@/components/GuideAddOn';
import TangaRide from '@/components/TangaRide';
import InrRateNote from '@/components/InrRateNote';
import PackagePhotos from '@/components/PackagePhotos';
import packagesData from '@/lib/packages.json';
import { planImage } from '@/lib/images';
import { serviceAlternates } from '@/lib/i18n-services';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import {
  breadcrumbSchema,
  serviceSchema,
  luxuryTourSchema,
  faqSchema,
  speakableSpec,
  webPageSchema,
  graphSchema,
  jsonLd,
  SITE,
  LAST_UPDATED,
} from '@/lib/seo';
import { fillRates, fillRatesDeep, usdOf } from '@/lib/rates';

type ServiceData = {
  title: string;
  description: string;
  quickAnswer: string;
  longDescription: string;
  features: string[];
  price: number;
  /** Price is a starting price ("From $X"), not a fixed total. */
  fromPrice?: boolean;
  duration: string;
  bestFor: string;
  tourSlug?: 'sunrise-luxury-innova' | 'sunrise-luxury-urbania';
  itinerary?: { time: string; title: string; detail: string }[];
  faqs: { question: string; answer: string }[];
  audience?: string;
  /** Search-result description, when the on-page one is a short tagline. */
  metaDescription?: string;
};

/**
 * Photography-only sessions, which include no guide. They are the only pages
 * that carry the guide notice: on a tour that does include a guide, a box
 * about where he cannot follow reads as "no guide", which is the opposite of
 * what is sold.
 */
const PACKAGES_WITHOUT_GUIDE = new Set([
  ...packagesData.packages.filter((p) => !p.guideIncluded).map((p) => p.id),
  'couple',
  'taj-agra-fort',
  'full-day',
]);

const RAW_SERVICES_DATA: Record<string, ServiceData> = {
  couple: {
    title: 'Couple & Pre-Wedding Photography',
    description: 'Editorial-style romantic portraits celebrating your love story against the ultimate monument of love.',
    metaDescription: fillRates('Couple and pre-wedding photoshoot at the Taj Mahal from {usd:pre-wedding} (about {inr:pre-wedding}): 2+ hours, 200+ photos, 30 edited photos and a cinematic video. Permit included.'),
    quickAnswer:
      'A 2+ hour editorial couple or pre-wedding photoshoot at the Taj Mahal in Agra. From {usd:pre-wedding} USD, includes 200+ high-resolution photos, 30 professionally edited photos of your choice, a 30-second cinematic video, posing direction, and an official government photography permit. Government-licensed photographer authorized to bring professional equipment inside the monument.',
    longDescription:
      'The Taj Mahal is the greatest monument to love ever built, making it the perfect backdrop for couple and pre-wedding photography. Our editorial-style sessions combine natural posing with creative direction to capture authentic emotion. We guide couples through the best angles, manage crowd movement for clean backgrounds, and utilize the changing light to create a diverse, magazine-worthy gallery.',
    features: ['2+ Hour Session', '200+ High-Resolution Photos', '30 Edited Photos (You Choose Which)', '30 Second Cinematic Video', 'Posing Direction & Creative Styling', 'Customisable — 20% advance confirms the booking'],
    price: usdOf('pre-wedding'),
    duration: '2+ Hours',
    bestFor: 'Engagements, Pre-Weddings, Anniversaries',
    faqs: [
      { question: 'How much does a couple photoshoot at the Taj Mahal cost?', answer: 'The Couple & Pre-Wedding package starts from {usd:pre-wedding} USD for a 2+ hour editorial session including 200+ high-resolution photos, 30 edited photos of your choice, and a 30-second cinematic video. A 20% advance confirms the booking.' },
      { question: 'Can we change outfits during the shoot?', answer: 'Yes. Outfit changes are allowed outside the monument gates. We plan the outfit sequence in advance so you maximise the session time inside the Taj Mahal complex.' },
      { question: 'Which photos get edited?', answer: 'You choose. After the gallery is delivered you pick any 30 photos and we professionally edit those.' },
      { question: 'When will we receive our photos?', answer: 'A private online gallery with your high-resolution photos is delivered within 48 to 72 hours. Your 30 chosen photos are professionally edited and delivered alongside the gallery.' },
    ],
  },
  'pre-wedding': {
    title: 'Pre-Wedding Photography at the Taj Mahal',
    description: 'Editorial-style romantic portraits celebrating your upcoming wedding at the monument of love.',
    metaDescription: fillRates('Pre-wedding photoshoot at the Taj Mahal from {usd:pre-wedding} (about {inr:pre-wedding}) with a licensed photographer: 200+ photos, 30 edited, cinematic video. Permit included.'),
    quickAnswer:
      'A pre-wedding photoshoot at the Taj Mahal in Agra by a government-licensed photographer. From {usd:pre-wedding} USD for a 2+ hour session, 200+ high-resolution photos, 30 edited photos of your choice, and a 30-second cinematic video. Authorized to bring professional photo equipment inside the complex.',
    longDescription:
      'A pre-wedding photoshoot at the Taj Mahal creates timeless images for your wedding invitations, save-the-dates, and personal collection. We specialize in creating diverse looks within a single session, guiding you through formal portraits, candid interactions, and creative compositions that tell your unique story. Our knowledge of the monument ensures we capture every iconic angle while avoiding crowds.',
    features: ['2+ Hour Session', '200+ High-Resolution Photos', '30 Edited Photos (You Choose Which)', '30 Second Cinematic Video', 'Posing Direction & Creative Styling', 'Customisable — 20% advance confirms the booking'],
    price: usdOf('pre-wedding'),
    duration: '2+ Hours',
    bestFor: 'Couples planning their wedding',
    faqs: [
      { question: 'Is the Taj Mahal a good location for pre-wedding photos?', answer: 'Yes. The Taj Mahal is the most iconic monument-to-love in the world. Sunrise gives you soft golden light, fewer crowds, and a clean backdrop ideal for editorial pre-wedding portraits.' },
      { question: 'Do we need a permit for a pre-wedding shoot?', answer: 'Yes — professional photography inside the Taj Mahal requires a permit issued by the Ministry of Tourism. The permit is included in this package.' },
    ],
  },
  'taj-agra-fort': {
    title: 'Taj Mahal + Agra Fort Heritage Trail Photography',
    description: 'A 5-hour photography trail covering both UNESCO World Heritage sites — Taj Mahal at sunrise and Agra Fort in morning light.',
    quickAnswer:
      'A 5-hour Heritage Trail photography session covering the Taj Mahal at sunrise and Agra Fort in morning light. {usd:taj-agra-fort} USD, includes 250+ high-resolution photos, photography permits for both monuments, transport between them, historical context during the shoot, and 48-hour gallery delivery. Monument entry tickets not included.',
    longDescription:
      'The Heritage Trail combines the two most iconic Mughal monuments in Agra into one visual story. We start at the Taj Mahal east gate for sunrise, capturing the changing colours on the marble for about two hours, then move to Agra Fort while the morning light is still soft. The licensed photographer is authorised at both monuments and knows the angles that frame the Taj Mahal from the fort balconies — the same view from which Shah Jahan reportedly gazed at the mausoleum during his imprisonment. 250+ high-resolution photos delivered within 48 to 72 hours.',
    features: ['5 Hour Session', '250+ High-Resolution Photos', 'Permits for Taj Mahal AND Agra Fort', 'Sunrise at Taj, Morning at Fort', 'Transport between monuments', 'Historical context during the shoot', '48-Hour Gallery Delivery'],
    price: usdOf('taj-agra-fort'),
    duration: '5 Hours',
    bestFor: 'History enthusiasts, architecture lovers, couples wanting more than just the Taj',
    faqs: [
      { question: 'Are tickets to both monuments included?', answer: 'Monument entry tickets are not included in the Heritage Trail package; only the photography permits for both Taj Mahal and Agra Fort are included. Tickets can be purchased on the day, or upgrade to a Sunrise Luxury Tour from Delhi which bundles tickets.' },
      { question: 'How long is the gap between Taj Mahal and Agra Fort?', answer: 'Roughly 15 minutes by car. We aim to finish the Taj Mahal session by 8:30 AM and begin Agra Fort by 9:00 AM so the light is still soft.' },
      { question: 'Can we add Mehtab Bagh (back side of the Taj)?', answer: 'Mehtab Bagh is included in the Full Day Agra Experience ({usd:full-day}). For the Heritage Trail, focus is on the two UNESCO sites.' },
    ],
  },
  'full-day': {
    title: 'Full Day Agra Photography Experience',
    description: 'Complete photographic coverage of Agra — Taj Mahal, Agra Fort, and Mehtab Bagh (back side of Taj) — in a single 8–10 hour day.',
    quickAnswer:
      'A full-day Agra photography experience covering the Taj Mahal at sunrise, Agra Fort in the morning, and Mehtab Bagh (back side of the Taj Mahal) at sunset. {usd:full-day} USD for 8–10 hours, 350+ high-resolution photos, monument permits, multiple outfit changes, dedicated A/C transport, and 48-hour gallery delivery.',
    longDescription:
      'The Full Day Agra Experience is our most comprehensive photography package for visitors based in Agra. Beginning at the Taj Mahal east gate for sunrise, the day moves through Agra Fort in the morning, an optional lunch break, and ends at Mehtab Bagh across the Yamuna river for the famous back-side sunset shot. The licensed photographer brings professional equipment to all three monuments. Multiple outfit changes are accommodated between locations, dedicated A/C transport handles the logistics, and 350+ high-resolution photos are delivered within 48 to 72 hours.',
    features: ['8–10 Hour Session', '350+ High-Resolution Photos', 'All Monument Photography Permits', 'Taj Mahal + Agra Fort + Mehtab Bagh', 'Multiple Outfit Changes', 'Dedicated A/C Transport', '48-Hour Gallery Delivery'],
    price: usdOf('full-day'),
    duration: '8–10 Hours',
    bestFor: 'Influencers, content creators, VIPs, full-portfolio visits',
    faqs: [
      { question: 'What is Mehtab Bagh and why is it included?', answer: 'Mehtab Bagh is the garden complex directly opposite the Taj Mahal across the Yamuna river, originally part of the same Mughal landscape design. It is the best sunset vantage point for the Taj Mahal and provides the famous "back side" view.' },
      { question: 'Can we add a pre-wedding component to the full day?', answer: 'Yes. The Pre-Wedding & Couple package ({usd:pre-wedding}) can be combined with the Full Day Experience for a customised quote. Contact us on WhatsApp to discuss.' },
      { question: 'Is transport included between locations?', answer: 'Yes. Dedicated A/C transport with a driver is included for the day, covering the three monuments and any lunch/refreshment stops.' },
    ],
  },
  'guided-photo-tour-small': {
    title: 'Guided Tour + Photo Combo · Small Group (1–5 Guests)',
    description: 'A licensed local guide across Agra plus a professional photographer at the Taj Mahal, with 40 natural digital photos and 5 reels. From {usd:guided-photo-tour-small} for up to 5 guests.',
    quickAnswer:
      'A budget-friendly guide + photographer combo at the Taj Mahal, Agra Fort and Mehtab Bagh / Itmad-ud-Daulah for 1 to 5 guests, from {usd:guided-photo-tour-small} USD. Includes a licensed local guide, a professional photographer, 40 natural digital photos and 5 reels. Inside the Taj Mahal itself a guide is not permitted alongside a photographer, so there your photographer takes you through; the guide is with you at Agra Fort, Mehtab Bagh and Itmad-ud-Daulah. A 20% advance confirms the booking and the balance is paid after the tour. Monument entry tickets are not included.',
    longDescription:
      'This combo package pairs a licensed local guide with a professional photographer for a single fixed price across the Taj Mahal, Agra Fort and Mehtab Bagh / Itmad-ud-Daulah. A licensed local guide is included throughout and narrates the Mughal history at Agra Fort, Mehtab Bagh and Itmad-ud-Daulah, while the photographer captures you at every iconic vantage point — the reflecting pool, the elevated platform, the gardens at the Taj, the Diwan-i-Khas, Sheesh Mahal and the famous balcony view of the Taj from Agra Fort. You receive 40 natural digital photos and 5 reels (couple, solo or family). Best for couples, solo travellers and small families up to 5 guests, and the itinerary is customisable. A 20% advance confirms the booking; the balance is paid after the tour. Monument entry tickets are separate.',
    features: [
      'Licensed local guide included — Agra Fort, Mehtab Bagh & Itmad-ud-Daulah',
      'Professional photographer alongside',
      '40 natural digital photos',
      '5 reels (couple / solo / family)',
      'Best photo locations & pose assistance',
      'Up to 5 guests — customisable to your plans',
      '20% advance confirms the booking, balance after the tour',
    ],
    price: usdOf('guided-photo-tour-small'),
    duration: 'Half day',
    bestFor: 'Couples, solo travellers, small families (1–5 guests)',
    faqs: [
      { question: 'How many people does the small-group package cover?', answer: 'The from-{usd:guided-photo-tour-small} USD price is for up to 5 guests in total. For groups of 6 or more, the from-{usd:guided-photo-tour-large} large-group package is the right choice.' },
      { question: 'Are monument entry tickets included?', answer: 'No. Taj Mahal and Agra Fort entry tickets are not included and must be purchased separately. Photography permits ARE included.' },
      { question: 'What do I receive?', answer: '40 natural digital photos delivered to a private gallery, plus 5 reels you can post straight to social media.' },
      { question: 'Which monuments does it cover?', answer: 'The Taj Mahal, Agra Fort and Mehtab Bagh / Itmad-ud-Daulah. The photographer is with you at every monument; the guide joins you everywhere except inside the Taj Mahal, where guides are not allowed alongside a photographer. The itinerary can be customised to your plans.' },
    ],
  },
  'guided-photo-tour-large': {
    title: 'Guided Tour + Photo Combo · Large Group (6–12 Guests)',
    description: 'The same guide + photographer combo at the Taj Mahal, Agra Fort and Mehtab Bagh / Itmad-ud-Daulah, scaled up for groups of 6 to 12 guests. Group portraits plus individual portraits. From {usd:guided-photo-tour-large}.',
    quickAnswer:
      'A guide + photographer combo at the Taj Mahal, Agra Fort and Mehtab Bagh / Itmad-ud-Daulah for groups of 6 to 12 guests, from {usd:guided-photo-tour-large} USD. Includes a licensed local guide, a professional photographer, group portraits and individual portraits, 60 natural digital photos and 7 reels. Inside the Taj Mahal itself a guide is not permitted alongside a photographer, so there your photographer takes you through; the guide is with you at Agra Fort, Mehtab Bagh and Itmad-ud-Daulah. A 20% advance confirms the booking and the balance is paid after the tour. Monument entry tickets are not included.',
    longDescription:
      'Built for larger families and friend groups visiting Agra together, this package covers up to 12 guests for a single fixed price. A licensed local guide is included throughout and narrates the Mughal history at Agra Fort, Mehtab Bagh and Itmad-ud-Daulah, while the photographer captures group portraits alongside individual portraits at every iconic spot. You receive 60 natural digital photos and 7 reels (group, solo, couple, kids or family) for the group. A 20% advance confirms the booking; the balance is paid after the tour. Monument entry tickets are separate. For groups of 5 or fewer, the from-{usd:guided-photo-tour-small} small-group package is the right pick.',
    features: [
      'Licensed local guide included — Agra Fort, Mehtab Bagh & Itmad-ud-Daulah',
      'Professional photographer alongside',
      '60 natural digital photos',
      '7 reels (group / solo / couple / kids / family)',
      'Group portraits AND individual portraits',
      'Up to 12 guests — customisable to your plans',
      '20% advance confirms the booking, balance after the tour',
    ],
    price: usdOf('guided-photo-tour-large'),
    duration: 'Half day',
    bestFor: 'Families and groups travelling together (6–12 guests)',
    faqs: [
      { question: 'How many people does the large-group package cover?', answer: 'Up to 12 guests in total. Larger groups can be split into multiple packages — message us on WhatsApp for a tailored quote.' },
      { question: 'Do we get group portraits and individual portraits?', answer: 'Yes. The photographer captures group portraits of everyone together AND individual portraits during the walk through the Taj Mahal, Agra Fort and Mehtab Bagh / Itmad-ud-Daulah. The guide is with you at every monument except inside the Taj Mahal, where guides cannot accompany a photographer.' },
      { question: 'Are monument tickets included?', answer: 'No. Taj Mahal and Agra Fort entry tickets are purchased separately. The photography permits and the guide are included.' },
      { question: 'How is this different from the Heritage Trail ({usd:taj-agra-fort})?', answer: 'This from-{usd:guided-photo-tour-large} combo focuses on a guided walk plus 60 photos and 7 reels. The Heritage Trail is a 5-hour dedicated photography session with 250+ high-resolution photos and a fully managed schedule — more output, no group cap.' },
    ],
  },
  'romantic-couple-shoot': {
    title: 'Romantic Couple Photoshoot at the Taj Mahal | {usd:romantic-couple-shoot}',
    description: 'A 2-hour private romantic photoshoot for two at the Taj Mahal with a government-licensed photographer, {usd:romantic-couple-shoot} USD. 150+ edited photos and 5 reels. Photography only; monument tickets are not included.',
    quickAnswer:
      'A 2-hour private romantic photoshoot for two at the Taj Mahal, {usd:romantic-couple-shoot} USD. A Ministry of Tourism licensed photographer meets you at your hotel, handles the official photography permit, directs the pose and the light so it feels natural, and delivers 150+ edited photos and 5 reels within 48 to 72 hours. It is photography only: no guide is included and monument entry tickets are separate.',
    longDescription:
      'The Taj Mahal was built by an emperor for the woman he loved, and couples tend to feel it the moment they walk in. The Romantic Couple Photoshoot is built around that feeling rather than around a shot list. Your licensed photographer meets you at your hotel, takes you through security with the professional equipment already cleared, and spends two hours with the two of you: the reflecting pool, the red sandstone gateways, the quiet steps and corners that most visitors walk past. There is no stiff posing. You are given small, human directions, such as walk, whisper something, look at each other, and the camera keeps moving so you forget it. The result is 150+ edited photos and 5 reels that look like the best day of the trip. Planning a wedding shoot with a cinematic video and 200+ photos? The Couple and Pre-Wedding package is the bigger production. Want the history of the monument as well? Add a licensed guide through the Guide + Photo tours.',
    features: [
      '{usd:romantic-couple-shoot} USD — exact quote confirmed on WhatsApp',
      '2-hour private session for two',
      '150+ edited photos',
      '5 reels',
      'Pose and expression direction, never stiff',
      'Photographer meets you at your hotel (no transport)',
      'Official photography permit included',
    ],
    price: usdOf('romantic-couple-shoot'),
    duration: '2 Hours',
    bestFor: 'Honeymooners, anniversary trips and couples who want soft, romantic portraits without a full pre-wedding production',
    itinerary: [
      { time: 'Step 1', title: 'Tell us your date', detail: 'Send your date and hotel on WhatsApp. We reply within minutes with a time and a fixed price.' },
      { time: 'Step 2', title: 'Meet at your hotel', detail: 'Your licensed photographer meets you at your hotel, usually around first light, and we go in together with the permit sorted.' },
      { time: 'Step 3', title: 'Two hours, just the two of you', detail: 'The reflecting pool, the sandstone gateways and the quiet corners, with gentle direction rather than rigid poses.' },
      { time: 'Step 4', title: 'Your photos', detail: 'Edited photos and reels arrive by private gallery within 48 to 72 hours.' },
    ],
    faqs: [
      { question: 'How much is the Romantic Couple Photoshoot?', answer: 'It is {usd:romantic-couple-shoot} USD for a 2-hour private session for two, with 150+ edited photos and 5 reels. We confirm the exact quote on WhatsApp before you book. Monument entry tickets are not included.' },
      { question: 'How is this different from the Couple and Pre-Wedding package?', answer: 'The Romantic Couple Photoshoot is a focused 2-hour session for honeymoons, anniversaries and date-day trips. The Couple and Pre-Wedding package is the bigger production for engaged couples: 2+ hours, 200+ photos, 30 edited photos of your choice and a cinematic video.' },
      { question: 'Can we bring more than one outfit?', answer: 'Yes, tell us before the day and we will plan the time and the locations around your outfits.' },
      { question: 'Is a guide included?', answer: 'No. This is a photography-only session, and inside the Taj Mahal a guide is not permitted alongside a photographer. If you want a guide for Agra Fort and the rest of the day, choose a Guide + Photo tour.' },
      { question: 'Do I need a permit for a professional photographer?', answer: 'The official photography permit is included. Professional equipment needs a permit that only a licensed photographer can hold, so we arrange it.' },
      { question: 'How do I confirm the booking?', answer: 'A 20% advance confirms the date; the balance is paid after the shoot.' },
    ],
  },
  'solo-photoshoot': {
    title: 'Solo Portrait Photoshoot at the Taj Mahal | From {usd:solo-photoshoot}',
    description: 'A private 1-hour portrait session for one person at the Taj Mahal with a government-licensed photographer, from {usd:solo-photoshoot} USD. 60+ edited photos and 2 reels. Photography only; monument tickets are not included.',
    quickAnswer:
      'A 1-hour private portrait session for one person at the Taj Mahal, starting from {usd:solo-photoshoot} USD. A Ministry of Tourism licensed photographer meets you at your hotel, handles the official photography permit, guides your pose and the light, and delivers 60+ edited photos and 2 reels within 48 to 72 hours. It is photography only: no guide is included and monument entry tickets are separate.',
    longDescription:
      'Travelling on your own does not have to mean a camera roll of selfies and favours asked of strangers. The Solo Portrait Photoshoot is a shorter, lighter session built for one person: a licensed photographer who knows where the light falls on the marble, who tells you where to stand and what to do with your hands, and who keeps the shoot moving so it feels like a walk rather than a pose. You keep the permit, the timing and the logistics off your mind. The photographer meets you at your hotel, takes you through the security queue with the professional equipment already cleared, and shoots for about an hour at the spots that work best for a single person: the central walkway, the reflecting pool, the gardens and the quiet corners. You receive 60+ edited photos and 2 reels. Prefer more time, more outfits or more of Agra? The Sunrise Photoshoot adds length and more frames, and the Guide + Photo tours add a licensed guide at Agra Fort and Mehtab Bagh.',
    features: [
      'Starting from {usd:solo-photoshoot} USD — exact quote confirmed on WhatsApp',
      '1-hour private session for one person',
      '60+ edited photos',
      '2 reels',
      'Photographer meets you at your hotel (no transport)',
      'Official photography permit included',
      'Pose and location guidance for solo portraits',
    ],
    price: usdOf('solo-photoshoot'),
    fromPrice: true,
    duration: '1 Hour',
    bestFor: 'Solo travellers, creators and anyone who wants portraits of just themselves at the Taj Mahal',
    itinerary: [
      { time: 'Step 1', title: 'Pick your date', detail: 'Send us your date and hotel on WhatsApp. We reply within minutes with a time and a fixed price.' },
      { time: 'Step 2', title: 'Meet at your hotel', detail: 'Your licensed photographer meets you at your hotel, usually around first light, and we go in together with the permit sorted.' },
      { time: 'Step 3', title: 'Your hour at the Taj Mahal', detail: 'About an hour at the best single-person spots, with direction on pose, expression and light.' },
      { time: 'Step 4', title: 'Your photos', detail: 'Edited photos and reels arrive by private gallery within 48 to 72 hours.' },
    ],
    faqs: [
      { question: 'How much is a solo photoshoot at the Taj Mahal?', answer: 'It starts from {usd:solo-photoshoot} USD for a 1-hour private session for one person, with 60+ edited photos and 2 reels. We confirm one all-in quote on WhatsApp before you book. Monument entry tickets are not included.' },
      { question: 'What is the difference between the Solo Portrait and Sunrise photoshoots?', answer: 'The Solo Portrait is a shorter, one-person session from {usd:solo-photoshoot}. The Sunrise Photoshoot is {usd:sunrise}, runs 1.5 to 2 hours, includes 120+ photos and 3 to 5 reels, and suits solo travellers, couples and families.' },
      { question: 'Is a guide included?', answer: 'No. This is a photography-only session. Inside the Taj Mahal a guide is not permitted alongside a photographer. If you want a guide for Agra Fort and the rest of the day, choose a Guide + Photo tour.' },
      { question: 'Do I need a permit for a professional photographer?', answer: 'The official photography permit is included. Professional equipment needs a permit that only a licensed photographer can hold, so we arrange it.' },
      { question: 'Are monument entry tickets included?', answer: 'No. Taj Mahal entry tickets are purchased separately and are set by the Archaeological Survey of India.' },
      { question: 'How do I confirm the booking?', answer: 'A 20% advance confirms the date; the balance is paid after the shoot.' },
    ],
  },
  'transport-guide': {
    title: 'Transport + Guide | Same Day Agra Tour with Private Car & Licensed Guide',
    description: 'A same-day Agra tour with a private A/C car and chauffeur plus a Ministry of Tourism licensed guide, starting from {usd:transport-guide} USD. The exact quote is confirmed on WhatsApp. No photographer included.',
    quickAnswer:
      'A same-day Agra tour combo: an air-conditioned car with a professional chauffeur plus a Ministry of Tourism licensed guide, starting from {usd:transport-guide} USD. Covers the Taj Mahal, Agra Fort, Itmad-ud-Daulah and Mehtab Bagh with pickup from your Agra hotel, the railway station or the airport. No photographer is included, so it is ideal if you shoot on your own phone or camera. Monument entry tickets are not included.',
    longDescription:
      'Transport + Guide keeps the money side simple: one same-day Agra itinerary, one clear quote on WhatsApp, starting from {usd:transport-guide} USD. No inflated bundles, no vague inclusions, no surprises at the car door. A private air-conditioned car with a professional chauffeur handles every transfer from your Agra hotel, the railway station or the airport, and a Ministry of Tourism licensed guide brings the history to life across the Taj Mahal, Agra Fort, Itmad-ud-Daulah and Mehtab Bagh. The guide knows every good phone-photo and selfie spot and will happily take shots of you on your own device; there is simply no professional photographer in this package, which is what keeps it lean. Monument entry tickets stay separate and are always listed in your quote so you can see exactly where every dollar goes. Longer multi-city routes can be quoted on request.',
    features: [
      'Starting from {usd:transport-guide} USD — exact quote confirmed on WhatsApp before you book',
      'Same day tour · Agra only',
      'Private A/C car with professional chauffeur',
      'Ministry of Tourism licensed local guide',
      'Hotel / railway station / Agra airport pickup',
      'Taj Mahal, Agra Fort, Itmad-ud-Daulah & Mehtab Bagh',
      'No photographer included — bring your own camera',
    ],
    price: usdOf('transport-guide'),
    fromPrice: true,
    duration: 'Same Day · Agra',
    bestFor: 'Independent travellers who want a private car and a licensed guide in Agra with simple, transparent pricing',
    itinerary: [
      { time: 'Step 1', title: 'Tell us your date', detail: 'Send us your Agra date and pickup point — hotel, railway station or airport — in the booking form.' },
      { time: 'Step 2', title: 'Get one clear quote', detail: 'We reply on WhatsApp within 10 minutes with a single all-in price for the day — starting from {usd:transport-guide}.' },
      { time: 'Step 3', title: 'Your guided day in Agra', detail: 'The private A/C car and licensed guide cover the Taj Mahal, Agra Fort, Itmad-ud-Daulah and Mehtab Bagh at your pace.' },
      { time: 'Step 4', title: 'Drop wherever suits you', detail: 'End at your hotel, the railway station or the airport — whatever fits your onward plans.' },
    ],
    faqs: [
      { question: 'How much does the Transport + Guide package cost?', answer: 'It starts from {usd:transport-guide} USD for a same-day Agra itinerary with a private A/C car and a Ministry of Tourism licensed guide. Tell us your date and pickup point and we confirm one all-in quote on WhatsApp before you book. Monument entry tickets are not included.' },
      { question: 'What does the day cover?', answer: 'The Taj Mahal, Agra Fort, Itmad-ud-Daulah and Mehtab Bagh, with pickup from your Agra hotel, the railway station or the airport. Longer multi-city routes can be quoted on request.' },
      { question: 'Is a photographer included?', answer: 'No — this package deliberately excludes the photographer, which keeps the price lean. If you want professional photos, choose a Guided Tour + Photo combo (from {usd:guided-photo-tour-small} / from {usd:guided-photo-tour-large}) or a photography package.' },
      { question: 'Can the guide take photos of us?', answer: 'The guide will happily take casual photos of you on your own phone or camera at the best spots, but professional photography with pro equipment requires a licensed photographer package.' },
      { question: 'Are monument entry tickets included?', answer: 'No. Entry tickets for the monuments on your route are purchased separately, and every quote lists them so the total cost is transparent.' },
      { question: 'How do I confirm the booking?', answer: 'A 20% advance confirms the date; the balance is paid after the tour.' },
    ],
  },
  'sunrise-luxury-innova': {
    title: 'Taj Mahal Sunrise Luxury Tour (Private Innova) | Delhi to Agra Same Day',
    description: 'A same-day private sunrise tour from Delhi/NCR to Agra in a Toyota Innova — guide, photographer, monument tickets and golf cart all included.',
    quickAnswer:
      'A same-day private sunrise tour from Delhi/NCR to Agra in a Toyota Innova for couples and small families (up to 6 guests). Starting from {usd:sunrise-luxury-innova} USD per person — exact quote confirmed on WhatsApp. Includes a Ministry of Tourism licensed guide and photographer, Taj Mahal and Agra Fort monument tickets, a private golf cart inside the Taj Mahal complex, and a security escort that skips the entry line. Pickup at ~2:30 AM, drop in Delhi by ~7-8 PM.',
    longDescription:
      'Leave your Delhi/NCR hotel before dawn and watch the first light hit the Taj Mahal a few hours later — all from the comfort of a private Toyota Innova driven by a professional chauffeur. Our team handles every detail of the day: a Ministry of Tourism licensed guide narrates the history of Shah Jahan and Mumtaz Mahal, a licensed photographer captures your family at the iconic sunrise vantage points, and a private golf cart whisks you from the gate to the mausoleum inside the Taj Mahal complex. A security escort moves you past the queue at both the Taj Mahal and Agra Fort. Monument tickets are included, so the price you see is the price you pay. Pickup and drop are available across Delhi, Noida, Gurugram, Ghaziabad and Faridabad.',
    features: [
      'Round-trip private Toyota Innova from Delhi/NCR',
      'Ministry of Tourism licensed guide (Government of India)',
      'Ministry of Tourism licensed photographer (Government of India)',
      'Private golf cart inside the Taj Mahal complex',
      'Skip-the-line entry with security escort',
      'Taj Mahal & Agra Fort monument tickets included',
      'Sunrise arrival, full-day same-day return',
    ],
    price: usdOf('sunrise-luxury-innova'),
    fromPrice: true,
    duration: 'Same Day · 14–16 Hours',
    bestFor: 'Couples and families (up to 6 guests)',
    tourSlug: 'sunrise-luxury-innova',
    audience: 'Couples and families up to 6 guests',
    itinerary: [
      { time: '02:30 AM', title: 'Hotel pickup in Delhi/NCR', detail: 'Private Toyota Innova collects you from your hotel in Delhi, Noida, Gurugram, Ghaziabad or Faridabad.' },
      { time: '02:45 AM', title: 'Yamuna Expressway to Agra', detail: 'Roughly 3.5 to 4 hours on the Yamuna Expressway, depending on traffic, with a short refreshment stop.' },
      { time: '06:00 AM', title: 'Sunrise at the Taj Mahal', detail: 'Skip the line with our security escort. Private golf cart ferries you inside the complex. The licensed photographer captures sunrise portraits.' },
      { time: '09:00 AM', title: 'Breakfast at a heritage hotel', detail: 'Optional breakfast at a heritage hotel in Agra (own account).' },
      { time: '10:30 AM', title: 'Agra Fort tour', detail: 'Licensed guide narrates the Mughal history at the Diwan-i-Khas, Sheesh Mahal and Musamman Burj — the famous balcony view of the Taj Mahal.' },
      { time: '01:00 PM', title: 'Lunch & return drive', detail: 'Lunch in Agra (own account), then the Innova drives you back via the Yamuna Expressway.' },
      { time: '07:00–08:00 PM', title: 'Hotel drop in Delhi/NCR', detail: 'Comfortable evening drop at your starting hotel.' },
    ],
    faqs: [
      { question: 'How much does the Sunrise Luxury Tour from Delhi cost?', answer: 'The Sunrise Luxury Tour in a private Toyota Innova starts from {usd:sunrise-luxury-innova} USD per person for up to 6 guests; the exact quote is confirmed on WhatsApp before you book. Includes vehicle, guide, photographer, Taj Mahal and Agra Fort tickets, golf cart inside the Taj complex, and security escort to skip the line.' },
      { question: 'What time does the tour pick up from Delhi?', answer: 'Pickup is around 2:30 AM from your hotel in Delhi/NCR (Delhi, Noida, Gurugram, Ghaziabad or Faridabad). The drive to Agra on the Yamuna Expressway takes roughly three and a half to four hours depending on traffic, so you arrive in time for sunrise at the Taj Mahal.' },
      { question: 'Are Taj Mahal entry tickets included?', answer: 'Yes. The price includes monument tickets for both the Taj Mahal and Agra Fort, and the confirmed WhatsApp quote (starting from {usd:sunrise-luxury-innova} per person) is the all-in price per person, and every trip is custom.' },
      { question: 'How many people fit in the Innova?', answer: 'The Toyota Innova seats up to 6 guests comfortably. For larger families or groups, choose the Sunrise Luxury Urbania (from {usd:sunrise-luxury-urbania} per person) which carries up to 13 guests.' },
      { question: 'Is there a security escort?', answer: 'Yes. We are accompanied by a security escort who allows our group to bypass the regular ticket queue at both the Taj Mahal east gate and Agra Fort.' },
      { question: 'Is the Taj Mahal open on Fridays?', answer: 'No — the Taj Mahal is closed every Friday for prayers. We schedule the sunrise tour for any other day of the week.' },
    ],
  },
  'sunrise-luxury-urbania': {
    title: 'Taj Mahal Sunrise Luxury Urbania Tour | Delhi to Agra for Groups',
    description: 'Our flagship same-day sunrise tour from Delhi/NCR to Agra in a private Force Urbania luxury coach for larger families and groups.',
    quickAnswer:
      'A same-day private sunrise tour from Delhi/NCR to Agra in a Force Urbania luxury coach for larger families and groups (up to 13 guests). Starting from {usd:sunrise-luxury-urbania} USD per person — exact quote confirmed on WhatsApp. Includes a Ministry of Tourism licensed guide and photographer, Taj Mahal and Agra Fort tickets, a private golf cart inside the Taj Mahal complex, and a security escort to skip the entry line. Reclining seats, A/C and Wi-Fi onboard.',
    longDescription:
      'Built for larger families and travel groups, the Sunrise Luxury Urbania tour takes up to 13 guests from Delhi/NCR to Agra and back in a single day in a private Force Urbania — a premium luxury coach with reclining seats, climate control and Wi-Fi. The structure of the day mirrors our private Innova tour: a sunrise arrival at the Taj Mahal east gate, a private golf cart inside the complex, a Ministry of Tourism licensed guide for the historical narration, a licensed photographer to document the visit, monument tickets to both the Taj Mahal and Agra Fort, and a security escort that lets everyone skip the queue. Because the coach has the capacity, families travelling together no longer need to split across multiple vehicles. Pickup and drop are available across Delhi, Noida, Gurugram, Ghaziabad and Faridabad.',
    features: [
      'Round-trip private Force Urbania luxury coach',
      'Capacity for up to 13 guests',
      'Ministry of Tourism licensed guide (Government of India)',
      'Ministry of Tourism licensed photographer (Government of India)',
      'Private golf cart inside the Taj Mahal complex',
      'Skip-the-line entry with security escort',
      'Taj Mahal & Agra Fort monument tickets included',
      'Reclining seats, A/C and Wi-Fi onboard',
    ],
    price: usdOf('sunrise-luxury-urbania'),
    fromPrice: true,
    duration: 'Same Day · 14–16 Hours',
    bestFor: 'Families and groups travelling together (up to 13 guests)',
    tourSlug: 'sunrise-luxury-urbania',
    audience: 'Families and groups up to 13 guests',
    itinerary: [
      { time: '02:30 AM', title: 'Hotel pickup in Delhi/NCR', detail: 'Private Force Urbania luxury coach collects your group from one hotel in Delhi, Noida, Gurugram, Ghaziabad or Faridabad.' },
      { time: '02:45 AM', title: 'Yamuna Expressway to Agra', detail: 'Relax in reclining seats with A/C and Wi-Fi during the 3 to 3.5-hour drive.' },
      { time: '06:00 AM', title: 'Sunrise at the Taj Mahal', detail: 'Security escort moves the group past the entry line. A private golf cart takes everyone from the gate to the mausoleum platform. The licensed photographer captures group and individual portraits.' },
      { time: '09:00 AM', title: 'Breakfast in Agra', detail: 'Optional breakfast at a heritage hotel (own account).' },
      { time: '10:30 AM', title: 'Agra Fort tour', detail: 'Licensed guide tells the Mughal story across the Diwan-i-Khas, Sheesh Mahal and the famous Taj Mahal view from the fort balconies.' },
      { time: '01:00 PM', title: 'Lunch & return', detail: 'Lunch in Agra (own account). The Urbania drives the group back to Delhi.' },
      { time: '07:00–08:00 PM', title: 'Hotel drop in Delhi/NCR', detail: 'Group drop at your starting hotel.' },
    ],
    faqs: [
      { question: 'How much does the Sunrise Luxury Urbania tour cost?', answer: 'The Sunrise Luxury Urbania tour from Delhi/NCR to Agra starts from {usd:sunrise-luxury-urbania} USD per person for up to 13 guests in a private Force Urbania luxury coach; the exact quote is confirmed on WhatsApp before you book.' },
      { question: 'Why choose the Urbania over the Innova?', answer: 'The Force Urbania seats up to 13 guests in reclining seats with A/C and Wi-Fi, so larger families and friend groups stay together in one vehicle instead of splitting across multiple Innovas. The inclusions (guide, photographer, golf cart, tickets, security escort) are identical.' },
      { question: 'How many people can the Urbania carry?', answer: 'Up to 13 guests. For couples or families under 6 guests, the Sunrise Luxury Tour in a private Toyota Innova (from {usd:sunrise-luxury-innova} per person) is the better fit.' },
      { question: 'Are tickets included in the price?', answer: 'Yes. Taj Mahal and Agra Fort monument tickets are included in the confirmed quote, which starts from {usd:sunrise-luxury-urbania} USD per person.' },
      { question: 'Where does the tour pick up from?', answer: 'We pick up from any hotel in Delhi, Noida, Gurugram, Ghaziabad or Faridabad. Pickup is around 2:30 AM to reach the Taj Mahal for sunrise.' },
    ],
  },
  'taj-fort-ada-point-couple': {
    title: 'Taj Mahal + Agra Fort + ADA Point Photography Tour for Couples',
    description: 'A photography-only tour for couples: the Taj Mahal, Agra Fort and ADA Point, with entry tickets for the two of you included.',
    metaDescription: fillRates('Couples photography tour of the Taj Mahal, Agra Fort and ADA Point for {usd:taj-fort-ada-point-couple}, entry tickets for two included. Photography only, no videography.'),
    quickAnswer:
      'A photography-only tour for couples that covers the Taj Mahal, Agra Fort and ADA Point, a favourite photo point for the Taj Mahal. {usd:taj-fort-ada-point-couple} USD for the two of you, with entry tickets for two included. It is photographs, not videography: no reels or video. Photos are delivered within 48 to 72 hours.',
    longDescription:
      'This tour is for couples who want the whole of Agra in their photographs, not only one monument. Together we photograph the Taj Mahal, Agra Fort and ADA Point, which is a favourite photo point for the Taj Mahal, and your entry tickets are included. It is a photography tour: your photographer works through the places at your pace and you receive photographs, not video. Our lead photographer holds the Ministry of Tourism permit for professional equipment. Photography is prohibited inside the main mausoleum, and the Taj Mahal is closed every Friday, so we plan the day around that.',
    features: ['The Taj Mahal, Agra Fort and ADA Point in one tour', 'Made for couples', 'Entry tickets for two included', 'Photography only: no videography', 'Official photography permit included', 'Delivery within 48 to 72 hours'],
    price: usdOf('taj-fort-ada-point-couple'),
    duration: 'Planned with you',
    bestFor: 'Couples who want the whole of Agra in their photographs',
    faqs: [
      { question: 'What does the couples tour cover?', answer: 'The Taj Mahal, Agra Fort and ADA Point, a favourite photo point for the Taj Mahal, photographed for the two of you.' },
      { question: 'Are entry tickets included?', answer: 'Yes. Entry tickets for the two of you are included in the {usd:taj-fort-ada-point-couple} price.' },
      { question: 'Does it include video or reels?', answer: 'No. This tour is photography only. For reels, see the Sunrise Photoshoot.' },
      { question: 'Can we add a tanga ride?', answer: 'Yes, as an optional extra. It is charged separately and we confirm the price on WhatsApp.' },
      { question: 'Is the Taj Mahal open on Fridays?', answer: 'No. The Taj Mahal is closed every Friday, so we plan your day for any other day of the week.' },
    ],
  },
  'winter-fog-photoshoot': {
    title: 'Winter Taj Mahal Photoshoot with Guide (10 AM Start, December–January)',
    description: 'The Taj Mahal Sunrise Photoshoot moved to 10 a.m. for December and January, with a licensed guide included, because fog often hides the monument early in the morning.',
    metaDescription: fillRates('Taj Mahal winter photoshoot starting at 10 a.m. in December and January, with a licensed guide included: {usd:winter-fog-photoshoot}, 120+ photos, 3 to 5 reels and the photography permit.'),
    quickAnswer:
      'A Taj Mahal photoshoot for December and January that starts at 10 a.m. instead of sunrise, after the early-morning fog has had time to thin, with a licensed guide included. {usd:winter-fog-photoshoot} USD for a 1.5 to 2 hour photo session with 120+ photos and 3 to 5 reels, the official photography permit and a licensed guide for your day in Agra. Available in December and January only. Monument entry tickets are not included.',
    longDescription:
      'In December and January fog often hides the Taj Mahal in the early morning, and no source gives a dependable hour for it to clear. So for those two months we offer the Sunrise Photoshoot with a later start: 10 a.m., not sunrise. It is the same session, with 120+ photos and 3 to 5 reels, and a licensed guide is included for your day in Agra. Inside the Taj Mahal a guide is not permitted alongside a photographer, so there your photographer takes you through, and the guide is with you before and after and at the other places you visit. A later start gives the fog more time to thin but cannot promise it will; if it lingers we work with it, as our winter guide explains. The Taj Mahal is closed every Friday.',
    features: ['10 a.m. start, December and January only', '1.5 to 2 hour photo session', '120+ photos', '3 to 5 reels (solo / couple / family)', 'Licensed guide included for your day in Agra', 'Official photography permit included', 'Delivery within 48 to 72 hours'],
    price: usdOf('winter-fog-photoshoot'),
    duration: '10 AM start · December and January only',
    bestFor: 'Visitors in December or January who want a guide with them and a later, easier start than sunrise',
    faqs: [
      { question: 'Why does this tour start at 10 a.m.?', answer: 'In December and January fog often hides the Taj Mahal in the early morning. Starting at 10 a.m. gives the fog more time to thin. No one can promise when it clears, so if it lingers we plan the session around it.' },
      { question: 'What is the difference from the Sunrise Photoshoot?', answer: 'The session is the same: 120+ photos and 3 to 5 reels. This version starts at 10 a.m. and includes a licensed guide for your day in Agra, which is why it costs {usd:winter-fog-photoshoot}.' },
      { question: 'Is the guide with us inside the Taj Mahal?', answer: 'No. Inside the Taj Mahal a guide is not permitted alongside a photographer, so your photographer takes you through. The guide is with you before and after and at the other places you visit in Agra.' },
      { question: 'Can I book it outside December and January?', answer: 'This 10 a.m. version is for December and January. For other months the Sunrise Photoshoot is the better fit; message us on WhatsApp if you are unsure.' },
      { question: 'Are monument tickets included?', answer: 'No. Taj Mahal entry tickets are bought separately. Tell us if you would like help arranging them.' },
    ],
  },
  'golden-triangle-tour': {
    title: 'Golden Triangle Tour: Delhi, Agra and Jaipur with Guide, Photographer and Hotels',
    description: 'A custom Golden Triangle tour of Delhi, Agra and Jaipur with a private car, licensed guide, photographer and hotels, planned around you.',
    metaDescription: fillRates('Custom Golden Triangle tour of Delhi, Agra and Jaipur from {usd:golden-triangle-tour}: private car, licensed guide, photographer and hotels, planned around you.'),
    quickAnswer:
      'A custom Golden Triangle tour of Delhi, Agra and Jaipur with a private car, a licensed guide, a photographer and hotels, all arranged by us. Starting from {usd:golden-triangle-tour} USD. The final price depends on the number of days, the hotels, the car and the extras you choose, and we confirm an exact quote on WhatsApp before you pay anything.',
    longDescription:
      'The Golden Triangle is the classic first route through India: Delhi, Agra and Jaipur. We arrange the whole of it as one package: a private car with a driver, a licensed guide, a photographer in Agra, Delhi and Jaipur, and the hotels. Nothing is fixed. A short, simple trip and a long, luxurious one are both ordinary for us, so the price starts low and rises with the days, the hotels and what you add. The drive from Delhi to Agra on the Yamuna Expressway takes roughly three and a half to four hours door to door, and from Agra to Jaipur is about 240 kilometres, four to five hours by road. Tell us your dates and what matters most and we plan the rest. The Taj Mahal is closed every Friday, so we build the route around that.',
    features: ['Fully custom: days, hotels, car and extras set around you', 'Private car with a driver', 'Licensed guide', 'Photographer in Agra, Delhi and Jaipur', 'Hotels arranged by us, from simple to luxury', 'A Taj Mahal sunrise photoshoot can be added', 'Optional tanga ride (charged extra)'],
    price: usdOf('golden-triangle-tour'),
    fromPrice: true,
    duration: 'Custom · Multi-day',
    bestFor: 'First-time visitors to India, honeymooners and families who want one team to arrange the whole route',
    faqs: [
      { question: 'How much does the Golden Triangle tour cost?', answer: 'It starts from {usd:golden-triangle-tour} USD and the final price depends on the number of days, the hotels, the car and the extras. We confirm an exact quote on WhatsApp before you pay anything.' },
      { question: 'What is included?', answer: 'You choose. We can include a private car with a driver, a licensed guide, a photographer in Agra, Delhi and Jaipur, and hotels. Tell us what you want in the quote and we price exactly that.' },
      { question: 'How many days does it take?', answer: 'It is your decision. Delhi to Agra is roughly three and a half to four hours by road and Agra to Jaipur about four to five hours, so tell us how many days you have and we plan around them.' },
      { question: 'Can you add a Taj Mahal sunrise photoshoot?', answer: 'Yes. A sunrise photoshoot at the Taj Mahal can be part of the trip. The Taj Mahal is closed on Fridays, so we plan the day around that.' },
      { question: 'Are the hotels included?', answer: 'We arrange them for you, at the level you choose, and they are part of the quote.' },
    ],
  },
  'last-minute-golden-triangle': {
    title: 'Last-Minute Golden Triangle Tour: Delhi, Agra and Jaipur from Tomorrow',
    description: 'The custom Golden Triangle tour arranged at short notice, from tomorrow and sometimes even the same day, subject to availability.',
    metaDescription: fillRates('Last-minute Golden Triangle tour of Delhi, Agra and Jaipur from {usd:last-minute-golden-triangle}: private car, guide, photographer and hotels, often arranged for tomorrow.'),
    quickAnswer:
      'A last-minute Golden Triangle tour of Delhi, Agra and Jaipur, which we can often arrange for tomorrow and sometimes the same day, subject to availability. It is the same custom package as our Golden Triangle tour: a private car, a licensed guide, a photographer and hotels. Starting from {usd:last-minute-golden-triangle} USD, with an exact quote confirmed on WhatsApp.',
    longDescription:
      'Plans change, flights arrive early and trips get added at the last minute. If you need the Golden Triangle at short notice, message us as soon as you know. We can often arrange a private car, a licensed guide, a photographer and hotels for tomorrow, and sometimes for the same day, depending on availability on the dates you need. It is the same custom package as our standard Golden Triangle tour, so the price starts from the same figure and depends on the days, the hotels and the extras. Two things are limited: the Taj Mahal is closed every Friday, and photography permits at the Taj Mahal are limited each day, so tell us early if the photoshoot matters.',
    features: ['Arranged at short notice, often for tomorrow', 'Sometimes possible the same day, subject to availability', 'Private car with a driver', 'Licensed guide', 'Photographer in Agra, Delhi and Jaipur', 'Hotels arranged by us', 'Exact quote on WhatsApp before you pay'],
    price: usdOf('last-minute-golden-triangle'),
    fromPrice: true,
    duration: 'Custom · Starts tomorrow',
    bestFor: 'Travellers who need the Golden Triangle arranged at short notice',
    faqs: [
      { question: 'How soon can the tour start?', answer: 'Often from tomorrow, and sometimes the same day. It depends on availability on your dates, so message us on WhatsApp as soon as you know and we tell you what is possible.' },
      { question: 'How much does a last-minute Golden Triangle tour cost?', answer: 'It starts from {usd:last-minute-golden-triangle} USD, the same starting figure as the standard Golden Triangle tour. The final price depends on the days, the hotels and the extras, and we confirm an exact quote before you pay.' },
      { question: 'Can I still have a Taj Mahal photoshoot?', answer: 'Often yes, but photography permits at the Taj Mahal are limited each day and the monument is closed on Fridays. Tell us early if the photoshoot matters.' },
      { question: 'What if I only know the dates the day before?', answer: 'Message us anyway. If we cannot arrange everything we say so straight away, so you can make other plans.' },
    ],
  },
};

const servicesData: Record<string, ServiceData> = fillRatesDeep(RAW_SERVICES_DATA);

export async function generateStaticParams() {
  return Object.keys(servicesData).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData[slug];
  if (!service) return {};
  return {
    title: `${service.title} | From $${service.price}`,
    description: service.metaDescription ?? service.description,
    alternates: {
      canonical: `${SITE.url}/services/${slug}`,
      languages: {
        en: `${SITE.url}/services/${slug}`,
        ...serviceAlternates(slug, SITE.url),
        'x-default': `${SITE.url}/services/${slug}`,
      },
    },
    openGraph: {
      title: `${service.title} | Taj Mahal Photography`,
      description: service.description,
      url: `${SITE.url}/services/${slug}`,
      images: [{ url: `${SITE.url}${planImage(slug)}`, width: 1200, height: 630, alt: service.title }],
    },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = servicesData[slug];

  if (!service) {
    notFound();
  }

  const pageUrl = `${SITE.url}/services/${slug}`;
  const heroImage = planImage(slug);
  /** The solo photographs are portrait frames: text goes top (desktop) or bottom (phone), clear of the face. */
  const PORTRAIT_HEROES: Record<string, { title: string; sub: string }> = {
    'solo-photoshoot': { title: 'Solo Portrait Photoshoot', sub: 'Just you, a licensed photographer and the best hour of light at the Taj Mahal. From {usd:solo-photoshoot}.' },
    'romantic-couple-shoot': { title: 'Romantic Couple Photoshoot', sub: 'Two of you, one licensed photographer and the Taj Mahal at its softest. {usd:romantic-couple-shoot}.' },
  };
  const portraitHero = slug in PORTRAIT_HEROES;
  const heroTitle = PORTRAIT_HEROES[slug]?.title ?? service.title;
  const heroSub = fillRates(PORTRAIT_HEROES[slug]?.sub ?? service.description);
  const isLuxuryTour = Boolean(service.tourSlug);
  /** Only sessions that include no guide carry the notice — see PACKAGES_WITHOUT_GUIDE. */
  const showsGuideNotice = PACKAGES_WITHOUT_GUIDE.has(slug);

  const tripOrService = isLuxuryTour && service.tourSlug
    ? luxuryTourSchema({
        slug: service.tourSlug,
        name: service.title,
        description: service.description,
        price: service.price,
        image: `${SITE.url}${heroImage}`,
        vehicle: service.tourSlug === 'sunrise-luxury-innova' ? 'innova' : 'urbania',
        audience: service.audience ?? service.bestFor,
      })
    : serviceSchema(service.title, service.description, service.price, service.duration, pageUrl, `${SITE.url}${heroImage}`);

  const graph = graphSchema([
    breadcrumbSchema([
      { name: 'Home', url: SITE.url },
      { name: 'Services', url: `${SITE.url}/services` },
      { name: service.title, url: pageUrl },
    ]),
    webPageSchema({
      url: pageUrl,
      name: service.title,
      description: service.description,
      image: `${SITE.url}${heroImage}`,
      lastReviewed: LAST_UPDATED,
      speakableSelectors: ['.quick-answer', '.faq-answer', 'h1', 'h2'],
    }),
    tripOrService,
    {
      ...faqSchema(service.faqs),
      speakable: speakableSpec(['.faq-answer']),
    },
  ]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow bg-white">
        <div className={`relative h-[60vh] min-h-[500px] ${portraitHero ? 'md:h-[80vh]' : ''}`}>
          <Image
            src={heroImage}
            alt={service.title}
            fill
            className={`object-cover ${portraitHero ? 'object-[50%_36%]' : ''}`}
            priority
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className={`absolute inset-0 flex justify-center text-center px-4 ${portraitHero ? 'items-end pb-10 md:items-start md:pb-0 md:pt-32' : 'items-center pt-24'}`}>
            <div className="max-w-3xl">
              <span className="text-gold-400 font-bold tracking-widest uppercase mb-4 block">{isLuxuryTour ? 'Same-Day Luxury Tour' : 'Premium Service'}</span>
              <h1 className="display font-serif font-semibold text-white mb-6">{heroTitle}</h1>
              <p className="text-xl text-white/90">{heroSub}</p>
            </div>
          </div>
        </div>

        <div className="shell section">
          {/* Quick Answer block — direct-answer text that AI engines preferentially extract */}
          <div className="bg-marble-50 border-l-4 border-gold-500 p-6 mb-12 rounded-sm">
            <p className="text-xs uppercase tracking-widest text-gold-600 font-bold mb-2">Quick Answer</p>
            <p className="quick-answer text-ink-900 text-lg leading-relaxed">{service.quickAnswer}</p>
          </div>

          <PackagePhotos planId={slug} />

          {showsGuideNotice && <TajGuideNotice planId={slug} className="mb-6" />}
          <GuideAddOn planId={slug} className="mb-6" />
          <TangaRide planId={slug} className="mb-12" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2">
              <h2 className="font-serif text-3xl font-semibold text-ink-900 mb-6">About This {isLuxuryTour ? 'Tour' : 'Session'}</h2>
              <div className="prose prose-lg prose-slate max-w-none text-ink-700">
                <p>{service.longDescription}</p>
                <h3 className="font-serif text-2xl text-ink-900 mt-10 mb-4">What&apos;s Included</h3>
                <ul className="space-y-2">
                  {service.features.map((feature, i) => (
                    <li key={i}><strong>{feature}</strong></li>
                  ))}
                </ul>
                <p className="mt-6"><strong>Best For:</strong> {service.bestFor}</p>
              </div>

              {service.itinerary && (
                <div className="mt-12">
                  <h3 className="font-serif text-2xl text-ink-900 mb-6">Same-Day Itinerary</h3>
                  <ol className="space-y-4 border-l-2 border-gold-500 pl-6">
                    {service.itinerary.map((step, i) => (
                      <li key={i} className="relative">
                        <span className="absolute -left-[34px] top-0 inline-flex w-6 h-6 items-center justify-center rounded-full bg-gold-500 text-ink-900 text-xs font-bold">
                          {i + 1}
                        </span>
                        <p className="text-xs uppercase tracking-widest text-gold-600 font-bold">{step.time}</p>
                        <p className="font-serif text-lg font-semibold text-ink-900">{step.title}</p>
                        <p className="text-ink-700 text-sm">{step.detail}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {isLuxuryTour && (
                <div className="mt-12 bg-ink-900 text-white p-6 rounded-sm">
                  <p className="text-xs uppercase tracking-widest text-gold-400 font-bold mb-2">Compare</p>
                  <p className="mb-4 text-sm text-marble-300">
                    Looking for a different group size? The {service.tourSlug === 'sunrise-luxury-innova' ? fillRates('Sunrise Luxury Urbania (from {usd:sunrise-luxury-urbania} per person)') : fillRates('Sunrise Luxury Tour in a private Innova (from {usd:sunrise-luxury-innova} per person)')} covers the same itinerary {service.tourSlug === 'sunrise-luxury-innova' ? 'in a 13-seat Force Urbania luxury coach for larger groups' : 'in a 6-seat private Toyota Innova for couples and small families'}.
                  </p>
                  <Link
                    href={`/services/${service.tourSlug === 'sunrise-luxury-innova' ? 'sunrise-luxury-urbania' : 'sunrise-luxury-innova'}`}
                    className="link-sweep inline-flex min-h-[32px] items-center text-sm font-semibold text-gold-400 hover:text-gold-300"
                  >
                    See the other tour →
                  </Link>
                </div>
              )}

              {service.faqs.length > 0 && (
                <div className="mt-12">
                  <h3 className="font-serif text-2xl text-ink-900 mb-6">Frequently Asked Questions</h3>
                  <div className="space-y-6">
                    {service.faqs.map((f, i) => (
                      <div key={i}>
                        <p className="font-semibold text-ink-900 mb-1">{f.question}</p>
                        <p className="faq-answer text-ink-700">{f.answer}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-12">
                <QuickBook defaultPlanId={slug} />
              </div>

              <p className="mt-12 text-xs text-ink-400">Last updated: {LAST_UPDATED}</p>
            </div>

            <div>
              <div className="bg-marble-50 p-8 border border-marble-200 rounded-sm sticky top-32">
                <h3 className="font-serif text-2xl font-semibold text-ink-900 mb-2">{isLuxuryTour ? 'Tour Details' : 'Package Details'}</h3>
                <div className="text-3xl font-light text-ink-900 mb-1">
                  <Price planId={slug} usd={service.price} fromPrice={isLuxuryTour || service.fromPrice} />
                </div>
                <InrRateNote className="mb-2" />
                <p className="text-sm text-ink-500 mb-6">Duration: {service.duration}</p>
                <ul className="space-y-3 mb-8 text-sm text-ink-700">
                  {isLuxuryTour ? (
                    <>
                      <li className="flex items-start"><span className="text-gold-500 mr-3">✓</span> Private vehicle (Delhi/NCR ↔ Agra)</li>
                      <li className="flex items-start"><span className="text-gold-500 mr-3">✓</span> Govt. licensed guide</li>
                      <li className="flex items-start"><span className="text-gold-500 mr-3">✓</span> Govt. licensed photographer</li>
                      <li className="flex items-start"><span className="text-gold-500 mr-3">✓</span> Taj Mahal + Agra Fort tickets</li>
                      <li className="flex items-start"><span className="text-gold-500 mr-3">✓</span> Private golf cart inside complex</li>
                      <li className="flex items-start"><span className="text-gold-500 mr-3">✓</span> Skip-the-line security escort</li>
                    </>
                  ) : (
                    <>
                      <li className="flex items-center"><span className="text-gold-500 mr-3">✓</span> Official Photography Permit</li>
                      <li className="flex items-center"><span className="text-gold-500 mr-3">✓</span> Professional Equipment</li>
                      <li className="flex items-center"><span className="text-gold-500 mr-3">✓</span> 48-Hour Photo Delivery</li>
                    </>
                  )}
                </ul>
                <a href={`/book?plan=${slug}`} className="btn btn-ink btn-block">
                  Check Availability
                </a>
                {!isLuxuryTour && (
                  <p className="text-xs text-center text-ink-500 mt-4">* Monument entry tickets are not included.</p>
                )}
              </div>
            </div>
          </div>
        </div>
        <ContactForm />
      </main>
      <Footer />
      <StickyWhatsApp />
      <MobileActionBar />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(graph) }} />
    </div>
  );
}
