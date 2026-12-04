import { fillRatesDeep } from './rates';
// Shared content data — kept in a non-'use client' module so both server
// components (page JSON-LD) and client components (interactive UI) can import.

export type Faq = { question: string; answer: string };

const RAW_FAQS: Faq[] = [
  // The questions guests actually ask on WhatsApp before they book, which
  // are not the questions SEO lists suggest. Each one has cost somebody a
  // morning at some point.
  {
    question: 'Can I change clothes at the Taj Mahal?',
    answer:
      'No. There are no changing rooms inside the complex and changing anywhere in the gardens will be stopped. Arrive in what you want to be photographed in. If you want a second outfit, we plan a second location — Agra Fort, Mehtab Bagh or your hotel terrace — rather than a change on site.',
  },
  {
    question: 'Can a guide come inside the Taj Mahal with the photographer?',
    answer:
      'No, and this surprises almost everyone. Inside the Taj Mahal a guide is not permitted alongside a working photographer. On the combined guide-and-photographer packages the photographer accompanies you inside the complex, and the guide is with you at Agra Fort, Mehtab Bagh and Itimad-ud-Daulah. It is a monument rule, not ours, and we say it before you book.',
  },
  {
    question: 'How early should I arrive for a sunrise session?',
    answer:
      'Be at the gate as it opens, roughly thirty minutes before sunrise, which is around 6:20 to 6:40 in December and January and earlier in summer. We confirm the exact time the day before. The light that is worth being there for lasts about forty minutes, so arriving at the published sunrise time means queueing through it.',
  },
  {
    question: 'Do I need the extra ₹200 ticket?',
    answer:
      'Only if you want photographs on the raised marble plinth, which is where a good part of the classic frames are taken. The main entry ticket covers the gardens, the reflecting pool and the whole exterior. Photography inside the burial chamber is not allowed under any ticket.',
  },
  {
    question: 'What happens if it is foggy, raining or the monument is closed?',
    answer:
      'December and January fog can hide the building until mid-morning. We do not cancel on a forecast — fog here lifts unpredictably and a blank start often ends in the clearest light of the week — but if the morning is genuinely unusable and you are still in Agra, we reshoot at no extra cost. If you are not, we refund the advance.',
  },
  {
    question: 'Do you photograph solo travellers?',
    answer:
      'Often. The sunrise session is the same price whether you are one person or a family, and a solo traveller gets the most out of it: there is nobody to hand your phone to at 6 a.m., and the photographs people actually frame are the ones where they are not holding the camera.',
  },
  {
    question: 'Can I pay in Indian rupees, by UPI or bank transfer?',
    answer:
      'Yes to all three. Prices are quoted in US dollars and shown in rupees at the current rate. A 20% advance by UPI, bank transfer or payment link confirms the date; the balance is paid after the shoot, in cash or by transfer, in either currency.',
  },
  {
    question: 'Are drones allowed at the Taj Mahal?',
    answer:
      'No. The airspace over and around the complex is restricted, and flying a drone there is an offence rather than a refused item — the aircraft is seized. This applies outside the walls too, including Mehtab Bagh. Every aerial view you have seen is archive footage or was made under a specific government authorisation.',
  },
  {
    question: 'Is the price different for Indian and foreign guests?',
    answer:
      'The photography packages cost the same for everyone. Monument entry tickets are set by the Archaeological Survey of India and are much cheaper for Indian nationals — ₹50 against ₹1,100 — which is one reason tickets are quoted separately rather than bundled into a single flat price.',
  },
  {
    question: 'Can we be photographed at other monuments in Agra?',
    answer:
      'Yes. Agra Fort, Mehtab Bagh across the river and Itimad-ud-Daulah all photograph beautifully and are far quieter than the Taj Mahal. The Heritage Trail and Full Day packages cover them, and the guide can stay with you at these sites, unlike inside the Taj Mahal.',
  },
  {
    question: 'Do photographers need a permit inside the Taj Mahal?',
    answer:
      'Yes. Professional photography inside the Taj Mahal requires a permit issued by the Ministry of Tourism, Government of India. Unlicensed photographers are not allowed to bring professional equipment (such as tripods, external flashes or multiple lenses) past the security gates. As a licensed photographer, I hold the authorized access to shoot inside the complex.',
  },
  {
    question: 'Is photography allowed inside the Taj Mahal?',
    answer:
      'Photography is allowed in the gardens, near the reflecting pool, and around the exterior of the main mausoleum. Photography is strictly prohibited inside the main mausoleum where the cenotaphs of Shah Jahan and Mumtaz Mahal are located. A licensed photographer will guide you to all the legal vantage points for the best shots.',
  },
  {
    question: 'What is the best time of day for Taj Mahal photography?',
    answer:
      'Sunrise is universally the best time. The first golden rays paint the white marble in pink, gold and amber tones, and the crowds are at their thinnest. Late afternoon, about an hour before sunset, is the second best window for warm light. Midday produces harsh shadows and the dome can look washed out.',
  },
  {
    question: 'How much does a Taj Mahal photoshoot cost?',
    answer:
      'The Taj Mahal Sunrise Photoshoot is {usd:sunrise} USD for a 1.5–2 hour session with 120+ photos and 3–5 reels; the photographer meets you at your hotel and no transport is included. Couple and Pre-Wedding sessions start from {usd:pre-wedding} with 200+ high-resolution photos, 30 edited photos and a 30-second cinematic video. The Guide + Photo combo is from {usd:guided-photo-tour-small} for 1–5 guests and from {usd:guided-photo-tour-large} for 6–12 guests. Heritage Trail (Taj + Agra Fort) is {usd:taj-agra-fort} and Full Day Agra is {usd:full-day}. The Transport + Guide combo (private car + licensed guide, no photography) is a same-day Agra tour from {usd:transport-guide}. Every package is customisable and a 20% advance confirms the booking, with the balance paid after the tour. Same-day Sunrise Luxury Tours from Delhi start from {usd:sunrise-luxury-innova} per person (private Innova) and from {usd:sunrise-luxury-urbania} per person (Force Urbania luxury coach); exact quotes are confirmed on WhatsApp. All photography packages include the official permit; the luxury tours additionally include monument tickets and a private golf cart.',
  },
  {
    question: 'How do I book a Taj Mahal photographer?',
    answer:
      'Submit the inquiry form on this website or message us on WhatsApp at +91 83930 10125. We confirm availability within 10 minutes during business hours. Because permits are limited to 2 shoots per day, we recommend booking 2 to 3 weeks ahead for peak season (October to March).',
  },
  {
    question: 'When will we receive our photos?',
    answer:
      'A private online gallery with your high-resolution photos is delivered within 48 to 72 hours after the session. Couple and Pre-Wedding packages also include 30 edited photographs of your choice and a 30-second cinematic video.',
  },
  {
    question: 'What should I wear for a Taj Mahal photoshoot?',
    answer:
      'Bold, saturated colors such as red, emerald green, royal blue and gold photograph best against the white marble. Avoid pure white outfits — they blend with the monument. Flowy fabrics like sarees, lehengas, maxi dresses and dupattas add motion. Comfortable shoes are essential because the complex covers a large area.',
  },
  {
    question: 'Is the Taj Mahal open on Fridays?',
    answer:
      'No. The Taj Mahal is closed to visitors every Friday for prayers at the mosque inside the complex. Plan your photography session for any other day of the week.',
  },
  {
    question: 'Can you do a same-day Taj Mahal tour from Delhi?',
    answer:
      'Yes. Our Sunrise Luxury Tour (from {usd:sunrise-luxury-innova} per person in a private Toyota Innova for up to 6 guests) and Sunrise Luxury Urbania Tour (from {usd:sunrise-luxury-urbania} per person in a private Force Urbania luxury coach for up to 13 guests) both depart from Delhi/NCR around 2:30 AM, reach Agra for sunrise at the Taj Mahal, cover the Agra Fort, include monument tickets, a Ministry of Tourism licensed guide and photographer, a private golf cart inside the Taj complex, and a security escort to skip the entry line. Drop-off in Delhi/NCR is around 7–8 PM.',
  },
  {
    question: 'What is included in the Sunrise Luxury Tour from Delhi?',
    answer:
      'Round-trip private vehicle from Delhi/NCR, a Ministry of Tourism licensed tour guide, a Ministry of Tourism licensed photographer, Taj Mahal and Agra Fort monument tickets, a private golf cart inside the Taj Mahal complex, and a security escort that lets you skip the queue. Pickup and drop are available from Delhi, Noida, Gurugram, Ghaziabad and Faridabad.',
  },
  {
    question: 'How many people can join the Force Urbania luxury tour?',
    answer:
      'The Force Urbania is a 13-seater luxury coach with reclining seats, A/C and Wi-Fi, so the Sunrise Luxury Urbania tour (from {usd:sunrise-luxury-urbania} per person) comfortably accommodates families and groups of up to 13 guests.',
  },
  {
    question: 'How far is Delhi from the Taj Mahal in Agra?',
    answer:
      'Agra is about 230 km (143 miles) south-east of Delhi. On the Yamuna Expressway the drive takes roughly three and a half to four hours each way depending on traffic, which is why a same-day sunrise tour leaves Delhi at around 2:30 AM and returns by early evening.',
  },
  {
    question: 'Is photography allowed at Agra Fort?',
    answer:
      'Yes. Professional photography is allowed throughout most of Agra Fort, including the Diwan-i-Khas, Sheesh Mahal exteriors, Musamman Burj (where Shah Jahan was imprisoned), and the famous balconies that frame the Taj Mahal in the distance.',
  },
  {
    question: 'What camera equipment do you use?',
    answer:
      'I shoot with full-frame mirrorless and DSLR bodies paired with professional prime lenses (35mm, 50mm and 85mm) plus a versatile 24-70mm zoom. As a licensed photographer I am authorized to bring this equipment inside the Taj Mahal — unlicensed photographers are stopped at the gate for the same gear.',
  },
  {
    question: 'Are monument entry tickets included in the photography packages?',
    answer:
      'Monument entry tickets are not included in the standalone photography packages ({usd:guided-photo-tour-small} to {usd:full-day}). They ARE included in both Sunrise Luxury Tours from Delhi (both from {usd:sunrise-luxury-innova} per person). Foreign-national tickets to the Taj Mahal currently cost ₹1,100 plus ₹200 for the main mausoleum.',
  },
  {
    question: 'Do you offer pre-wedding photography at the Taj Mahal?',
    answer:
      'Yes. Our Pre-Wedding and Couple package (from {usd:pre-wedding}) is a 2+ hour editorial-style session that includes 200+ high-resolution photos, 30 edited photos of your choice, a 30-second cinematic video, and posing direction. It is one of our most popular packages alongside the sunrise session.',
  },
  {
    question: 'Do you have a budget package that combines a guide and a photographer?',
    answer:
      'Yes. Our Guided Tour + Photo combo covers the Taj Mahal, Agra Fort and Mehtab Bagh / Itmad-ud-Daulah with a licensed local guide and a professional photographer, both included. Inside the Taj Mahal itself a guide is not permitted alongside a photographer, so there your photographer takes you through; the guide is with you at every other monument. The small-group package starts from {usd:guided-photo-tour-small} USD for up to 5 guests (couples or small families) with 40 natural digital photos and 5 reels, and the large-group package starts from {usd:guided-photo-tour-large} USD for groups of 6 to 12 guests with 60 natural digital photos and 7 reels. A 20% advance confirms the booking and the balance is paid after the tour. Monument entry tickets are not included.',
  },
  {
    question: 'Do you provide transport within Agra with a photographer or guide?',
    answer:
      'Yes. Our Transport + Guide combo pairs a private air-conditioned car and chauffeur with a Ministry of Tourism licensed guide for a same-day Agra tour, starting from {usd:transport-guide} USD. It covers the Taj Mahal, Agra Fort, Itmad-ud-Daulah and Mehtab Bagh with pickup from your hotel, the railway station or Agra airport, and we confirm one clear all-in quote on WhatsApp before you book. No photographer is included, so it suits travellers who shoot their own photos; if you want professional photos, choose a Guided Tour + Photo combo (from {usd:guided-photo-tour-small} / from {usd:guided-photo-tour-large}) instead. Monument entry tickets are not included.',
  },
];

export const faqs: Faq[] = fillRatesDeep(RAW_FAQS);

export type Testimonial = {
  name: string;
  country: string;
  text: string;
  rating: number;
  datePublished: string;
};

export const testimonials: Testimonial[] = [
  {
    name: 'Sarah & James',
    country: 'United Kingdom',
    text: 'Booking a licensed photographer was the best decision we made. He knew exactly where to go to avoid the crowds and the photos are breathtaking. Security checked his badge at the gate and we walked right in with all the gear.',
    rating: 5,
    datePublished: '2026-02-12',
  },
  {
    name: 'Elena Rossi',
    country: 'Italy',
    text: 'Absolutely professional and highly skilled. The sunrise shoot was magical. He guided us on poses and made us feel so comfortable. The final edited pictures were delivered the next day!',
    rating: 5,
    datePublished: '2026-01-28',
  },
  {
    name: 'Michael Chen',
    country: 'United States',
    text: "I was worried about the strict photography rules I read about online. Having an official permit holder meant zero stress. He's a true artist and captured our proposal perfectly.",
    rating: 5,
    datePublished: '2025-12-19',
  },
];
