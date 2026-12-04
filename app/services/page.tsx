import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StickyWhatsApp from '@/components/StickyWhatsApp';
import MobileActionBar from '@/components/MobileActionBar';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Price from '@/components/Price';
import InrRateNote from '@/components/InrRateNote';
import { breadcrumbSchema, offerSchema, webPageSchema, graphSchema, jsonLd, SITE, LAST_UPDATED } from '@/lib/seo';
import { planImage } from '@/lib/images';
import { fillRates, usdOf } from '@/lib/rates';

export const metadata: Metadata = {
  title: 'Services & Prices',
  description: fillRates('Taj Mahal photography from {usd:sunrise}, Agra transport and a licensed guide from {usd:transport-guide}, and same-day Sunrise Luxury Tours from Delhi from {usd:sunrise-luxury-innova} per person.'),
  alternates: { canonical: `${SITE.url}/services` },
  openGraph: {
    title: 'Taj Mahal Photography Services | Licensed Photographer',
    description: 'Premium photography services at the Taj Mahal by a government-licensed photographer.',
    url: `${SITE.url}/services`,
    images: [{ url: SITE.image, width: 1200, height: 630, alt: 'Taj Mahal Photography Services' }],
  },
};

const services = [
  {
    id: 'sunrise',
    title: 'Taj Mahal Sunrise Photoshoot',
    description: 'Experience the magic of the Taj Mahal at dawn. This is our most popular package, offering the best lighting and fewest crowds. Your photographer meets you at your hotel — no car or transport is included — and the session is fully customisable to your plans.',
    features: ['1.5–2 Hour Session', '120+ Photos', '3–5 Reels (Solo / Couple / Family)', 'Photographer meets you at your hotel (no transport)', 'Customisable — 20% advance confirms booking'],
    price: usdOf('sunrise'),
  },
  {
    id: 'couple',
    title: 'Couple & Pre-Wedding Photography',
    description: 'Celebrate your love story at the ultimate monument of love. We provide editorial-style posing guidance while capturing candid, romantic moments.',
    features: ['2+ Hour Session', '200+ High-Resolution Photos', '30 Edited Photos (you choose which)', '30 Second Cinematic Video', 'Posing direction', 'Customisable — 20% advance confirms booking'],
    price: usdOf('pre-wedding'),
  },
  {
    id: 'romantic-couple-shoot',
    title: 'Romantic Couple Photoshoot',
    description: 'A softer, shorter alternative to a full pre-wedding shoot: two hours for the two of you, with a licensed photographer directing the pose, the light and the moment. Made for honeymoons, anniversaries and date-day trips.',
    features: ['2 Hour Private Session', '150+ Edited Photos', '5 Reels', 'Pose and expression direction', 'Photographer meets you at your hotel (no transport)', 'Customisable — 20% advance confirms booking'],
    price: usdOf('romantic-couple-shoot'),
  },
  {
    id: 'solo-photoshoot',
    title: 'Solo Portrait Photoshoot',
    description: 'Portraits of just you at the Taj Mahal, by a licensed photographer who guides the pose and the light. A shorter, lighter session for solo travellers and creators.',
    features: ['1 Hour Private Session', '60+ Edited Photos', '2 Reels', 'Photographer meets you at your hotel (no transport)', 'Customisable — 20% advance confirms booking'],
    price: usdOf('solo-photoshoot'),
  },
  {
    id: 'guided-photo-tour-small',
    title: 'Guided Tour + Photo · Small Group (1–5 Guests)',
    description: 'A licensed local guide included across Agra, plus a professional photographer at every monument. 40 natural digital photos and 5 reels for up to 5 guests. Inside the Taj Mahal itself guides are not permitted alongside a photographer, so there your photographer takes you through. Monument tickets not included.',
    features: ['Licensed local guide included — Agra Fort, Mehtab Bagh & Itmad-ud-Daulah', 'Professional photographer alongside', '40 natural digital photos', '5 reels (couple / solo / family)', 'Best photo locations & pose assistance', 'Up to 5 guests — customisable', '20% advance confirms booking, balance after the tour'],
    price: usdOf('guided-photo-tour-small'),
  },
  {
    id: 'guided-photo-tour-large',
    title: 'Guided Tour + Photo · Large Group (6–12 Guests)',
    description: 'The same guide + photographer combo covering the Taj Mahal, Agra Fort and Mehtab Bagh / Itmad-ud-Daulah, scaled up for groups of 6 to 12 guests. A licensed guide is included throughout; inside the Taj Mahal your photographer takes you through. 60 natural digital photos and 7 reels. Monument tickets not included.',
    features: ['Licensed local guide included — Agra Fort, Mehtab Bagh & Itmad-ud-Daulah', 'Professional photographer alongside', '60 natural digital photos', '7 reels (group / solo / couple / kids / family)', 'Group portraits + individual portraits', 'Up to 12 guests — customisable', '20% advance confirms booking, balance after the tour'],
    price: usdOf('guided-photo-tour-large'),
  },
  {
    id: 'transport-guide',
    title: 'Transport + Guide (No Photography)',
    description: fillRates('A same-day Agra tour with a private A/C car and chauffeur plus a Ministry of Tourism licensed guide, starting from {usd:transport-guide}. Covers the Taj Mahal, Agra Fort, Itmad-ud-Daulah and Mehtab Bagh. No photographer — shoot on your own camera. Monument tickets not included.'),
    features: [fillRates('Starting from {usd:transport-guide} — exact quote on WhatsApp'), 'Same day tour · Agra only', 'Private A/C car + chauffeur', 'Ministry of Tourism licensed guide', 'Hotel / railway station / Agra airport pickup', 'Taj Mahal, Agra Fort, Itmad-ud-Daulah & Mehtab Bagh', 'No photographer — bring your own camera'],
    price: usdOf('transport-guide'),
  },
  {
    id: 'sunrise-luxury-innova',
    title: 'Taj Mahal Sunrise Luxury Tour (Innova)',
    description: 'Same-day sunrise tour from Delhi/NCR to Agra in a private Toyota Innova. Covers the Taj Mahal and Agra Fort with a Ministry of Tourism licensed guide and photographer, monument tickets, a private golf cart inside the Taj complex, and a security escort to skip the line. Ideal for couples and small families.',
    features: ['Same Day · 14–16 Hours', 'Private Toyota Innova (Delhi/NCR ↔ Agra)', 'Govt. licensed guide & photographer', 'Taj Mahal + Agra Fort tickets included', 'Private golf cart inside Taj complex', 'Skip-the-line with security escort'],
    price: usdOf('sunrise-luxury-innova'),
  },
  {
    id: 'sunrise-luxury-urbania',
    title: 'Taj Mahal Sunrise Luxury Urbania',
    description: 'The flagship same-day sunrise tour from Delhi/NCR for larger families and groups. Travel in a private Force Urbania luxury coach with reclining seats, A/C and Wi-Fi. Includes a Ministry of Tourism licensed guide and photographer, Taj Mahal and Agra Fort tickets, a private golf cart inside the Taj complex, and a security escort to skip the line.',
    features: ['Same Day · 14–16 Hours', 'Private Force Urbania luxury coach', 'Up to 13 guests', 'Govt. licensed guide & photographer', 'Taj Mahal + Agra Fort tickets included', 'Private golf cart inside Taj complex', 'Skip-the-line with security escort'],
    price: usdOf('sunrise-luxury-urbania'),
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen flex flex-col pt-20 bg-ink-900">
      <Header />

      <main className="flex-grow bg-marble-50">
        <div className="bg-ink-900 text-white section">
          <div className="shell-narrow max-w-4xl text-center">
            <span className="eyebrow text-gold-400 mb-4 block">Our Expertise</span>
            <h1 className="h1-fluid font-serif font-semibold mb-6">Photography Services</h1>
            <p className="text-lg text-marble-300">Premium, authorized photoshoots tailored to your needs. All packages include official photography permit authorization.</p>
            <InrRateNote full className="text-ink-400 mt-4" />
          </div>
        </div>

        <div className="shell section">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div key={service.id} className={`flex flex-col ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}>
                <div className="w-full lg:w-1/2">
                  {/* Mounted like a print, leaning the opposite way each time
                      the layout flips sides. */}
                  <div
                    className="collage-card"
                    style={{ ['--tilt' as string]: index % 2 ? '1.4deg' : '-1.4deg' }}
                  >
                    <div className="collage-media relative aspect-[4/3]">
                      <Image
                        src={planImage(service.id)}
                        alt={service.title}
                        fill
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <p className="collage-caption collage-body text-2xl">{service.title}</p>
                  </div>
                </div>
                <div className="w-full lg:w-1/2">
                  <div className="flex items-center gap-3 mb-4">
                    <h2 className="h2-fluid font-serif font-semibold text-ink-900">{service.title}</h2>
                  </div>
                  <p className="text-2xl font-light text-gold-600 mb-4">
                    From <Price planId={service.id} usd={service.price} codeClassName="text-sm text-ink-500" />
                  </p>
                  <p className="text-ink-700 text-lg mb-8">{service.description}</p>

                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-ink-800">
                        <span className="text-gold-500 mr-3">★</span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`/book?service=${service.id}`}
                    className="btn btn-ink btn-lg"
                  >
                    Check Availability
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AEO: Direct answers for service queries */}
        <section className="section bg-white border-t border-marble-200">
          <div className="shell-narrow max-w-4xl">
            <h2 className="font-serif text-3xl font-semibold text-ink-900 mb-8">Service Quick Answers</h2>
            <div className="space-y-8">
              <div>
                <h3 className="font-semibold text-ink-900 mb-2">What is included in a Taj Mahal photography package?</h3>
                <p className="text-ink-700">All packages include an official photography permit, a professional photographer with full-frame camera equipment, posing guidance, and high-resolution photos delivered within 48 to 72 hours via a private online gallery. Monument entry tickets are not included.</p>
              </div>
              <div>
                <h3 className="font-semibold text-ink-900 mb-2">Which Taj Mahal photography package is most popular?</h3>
                <p className="text-ink-700">The Sunrise Photoshoot (${usdOf('sunrise')}, 1.5–2 hours) is the most popular package. It offers the best natural lighting, fewest crowds, and captures the iconic color changes on the marble as the sun rises. Ideal for couples and solo travelers visiting for the first time.</p>
              </div>
              <div>
                <h3 className="font-semibold text-ink-900 mb-2">Can I combine multiple photography services?</h3>
                <p className="text-ink-700">Yes. The Taj Mahal + Agra Fort Heritage Trail (${usdOf('taj-agra-fort')}, 5 hours) and Full Day Agra Experience (${usdOf('full-day')}, 8-10 hours) combine multiple locations. Custom combinations can also be arranged upon request.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <StickyWhatsApp />
      <MobileActionBar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            graphSchema([
              breadcrumbSchema([
                { name: 'Home', url: SITE.url },
                { name: 'Services', url: `${SITE.url}/services` },
              ]),
              webPageSchema({
                url: `${SITE.url}/services`,
                name: 'Photography Services & Sunrise Luxury Tours from Delhi',
                description: 'All Taj Mahal photography packages and same-day Sunrise Luxury Tours from Delhi/NCR.',
                image: SITE.image,
                lastReviewed: LAST_UPDATED,
              }),
              {
                '@type': 'ItemList',
                '@id': `${SITE.url}/services#list`,
                name: 'Taj Mahal Photography Services',
                description: 'Professional photography services at the Taj Mahal by a government-licensed photographer.',
                itemListElement: services.map((s, i) => ({
                  '@type': 'ListItem',
                  position: i + 1,
                  item: {
                    '@type': 'Service',
                    name: s.title,
                    description: s.description,
                    url: `${SITE.url}/services/${s.id}`,
                    provider: { '@id': `${SITE.url}/#business` },
                    offers: offerSchema(s.title, s.price, s.description, `${SITE.url}/services/${s.id}`),
                  },
                })),
              },
            ]),
          ),
        }}
      />
    </div>
  );
}
