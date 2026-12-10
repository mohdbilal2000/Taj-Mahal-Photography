import Header from '@/components/Header';
import { fillRates, usdOf } from '@/lib/rates';
import PackagePhotos from '@/components/PackagePhotos';
import Footer from '@/components/Footer';
import StickyWhatsApp from '@/components/StickyWhatsApp';
import MobileActionBar from '@/components/MobileActionBar';
import Price from '@/components/Price';
import { planImage } from '@/lib/images';
import TajGuideNotice from '@/components/TajGuideNotice';
import GuideAddOn from '@/components/GuideAddOn';
import TangaRide from '@/components/TangaRide';
import InrRateNote from '@/components/InrRateNote';
import ContactForm from '@/components/ContactForm';
import { Metadata } from 'next';
import Image from 'next/image';
import { breadcrumbSchema, serviceSchema, faqSchema, speakableSpec, webPageSchema, graphSchema, jsonLd, SITE, LAST_UPDATED } from '@/lib/seo';
import { serviceAlternates } from '@/lib/i18n-services';

export const metadata: Metadata = {
  title: { absolute: fillRates('Taj Mahal Sunrise Photoshoot — from {usd:sunrise}, Licensed') },
  description: fillRates('Taj Mahal sunrise photoshoot, from {usd:sunrise}: 1.5–2 hours, 120+ photos, 3–5 reels, official permit included. Your photographer meets you at your hotel.'),
  alternates: {
    canonical: `${SITE.url}/services/sunrise`,
    languages: {
      en: `${SITE.url}/services/sunrise`,
      ...serviceAlternates('sunrise', SITE.url),
      'x-default': `${SITE.url}/services/sunrise`,
    },
  },
  openGraph: {
    title: 'Taj Mahal Sunrise Photoshoot | Licensed Photographer',
    description: 'Capture the Taj Mahal in the most magical morning light with a licensed photographer.',
    url: `${SITE.url}/services/sunrise`,
    images: [{ url: `${SITE.url}${planImage('sunrise')}`, width: 1200, height: 630, alt: 'Taj Mahal at Sunrise' }],
  },
};

const sunriseFaqs = [
  { question: 'What time does the Taj Mahal sunrise photoshoot start?', answer: 'The session starts at gate opening, which varies by season. Typically around 5:30 AM in summer and 6:30 AM in winter. We will confirm exact timing when you book.' },
  { question: 'How many photos will I receive from the sunrise session?', answer: 'You will receive more than 120 photographs plus 3 to 5 reels, delivered via a private online gallery within 48 to 72 hours.' },
  { question: 'Is the sunrise session worth the early wake-up?', answer: 'Absolutely. Sunrise offers the best natural lighting with warm golden tones, the fewest crowds for clean compositions, and the iconic sight of the marble changing colors as the sun rises. It is our most popular and highest-rated session.' },
];

export default function SunriseServicePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow bg-white">
        <div className="relative h-[60vh] min-h-[500px] md:h-[80vh]">
          <Image
            src={planImage('sunrise')}
            alt="Taj Mahal at sunrise with golden light on white marble"
            fill
            className="object-cover object-[50%_30%]"
            priority
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 flex items-start justify-center px-4 pt-28 text-center md:pt-32">
            <div className="max-w-3xl">
              <span className="text-gold-400 font-bold tracking-widest uppercase mb-4 block">Signature Service</span>
              <h1 className="display font-serif font-semibold text-white mb-6">Taj Mahal Sunrise Photoshoot</h1>
              <p className="text-xl text-white/90">The ultimate photography experience in the most magical morning light.</p>
            </div>
          </div>
        </div>

        <div className="shell section">
          <PackagePhotos planId="sunrise" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2">
              <h2 className="font-serif text-3xl font-semibold text-ink-900 mb-6">Why Choose the Sunrise Session?</h2>
              <div className="prose prose-lg prose-slate max-w-none text-ink-700">
                <p>
                  The Taj Mahal at sunrise is an ethereal experience. As the first rays of sun hit the white marble, the monument transforms, reflecting soft pinks, warm golds, and brilliant whites.
                </p>
                <p>
                  Beyond the lighting, the sunrise session offers the most crucial advantage for photography: <strong>fewer crowds</strong>. By entering as soon as the gates open, we capture wide, sweeping shots of you with the monument without hundreds of tourists in the background.
                </p>

                <TajGuideNotice planId="sunrise" className="mt-10" />
                <GuideAddOn planId="sunrise" className="mt-6" />
                <TangaRide planId="sunrise" className="mt-6" />

                <h3 className="font-serif text-2xl text-ink-900 mt-10 mb-4">What&apos;s Included</h3>
                <ul className="space-y-2">
                  <li><strong>1.5–2 Hour Guided Session:</strong> Plenty of time to explore all the best vantage points.</li>
                  <li><strong>120+ Photos:</strong> Professionally captured at all the best angles.</li>
                  <li><strong>3–5 Reels:</strong> Solo, couple or family — ready to post.</li>
                  <li><strong>We Meet You at Your Hotel:</strong> Your photographer meets you there and walks you to the gate. Transport is not included in this package.</li>
                  <li><strong>Official Photography Permit:</strong> Full authorization for professional equipment entry.</li>
                  <li><strong>Skip-the-Line Guidance:</strong> We know exactly which gate to use and how to navigate security quickly.</li>
                  <li><strong>Posing Direction:</strong> Gentle guidance to ensure you look natural and elegant.</li>
                  <li><strong>Private Online Gallery:</strong> Delivered within 48 to 72 hours for easy downloading and sharing.</li>
                  <li><strong>Fully Customisable:</strong> A 20% advance confirms the booking.</li>
                </ul>

                <h3 className="font-serif text-2xl text-ink-900 mt-10 mb-4">Sunrise Session Timeline</h3>
                <ol>
                  <li><strong>30 min before sunrise:</strong> Meet at the East Gate. Quick introductions and plan review.</li>
                  <li><strong>Gate opening:</strong> Enter together, clear security with official permit.</li>
                  <li><strong>First 30 minutes:</strong> Capture the iconic reflecting pool shots as the light transforms.</li>
                  <li><strong>Next 45–60 minutes:</strong> Move to the elevated platform for close-up portraits and varied angles.</li>
                  <li><strong>Final 30 minutes:</strong> Garden shots, candid moments, and any specific requests.</li>
                </ol>
              </div>
            </div>

            <div>
              <div className="bg-marble-50 p-8 border border-marble-200 rounded-sm sticky top-32">
                <h3 className="font-serif text-2xl font-semibold text-ink-900 mb-2">Package Details</h3>
                <div className="text-3xl font-light text-ink-900 mb-6">
                  <Price planId="sunrise" usd={usdOf('sunrise')} fromPrice />
                </div>
                <InrRateNote className="-mt-4 mb-6" />

                <ul className="space-y-4 mb-8 text-sm text-ink-700">
                  <li className="flex items-center"><span className="text-gold-500 mr-3">✓</span> Meeting Time: 5:30 AM (Varies by season)</li>
                  <li className="flex items-center"><span className="text-gold-500 mr-3">✓</span> Duration: 1.5–2 Hours</li>
                  <li className="flex items-center"><span className="text-gold-500 mr-3">✓</span> Photos: 120+ plus 3–5 reels</li>
                  <li className="flex items-center"><span className="text-gold-500 mr-3">✓</span> Delivery: 48 Hours</li>
                  <li className="flex items-center"><span className="text-gold-500 mr-3">✓</span> Official Permit Included</li>
                  <li className="flex items-center"><span className="text-gold-500 mr-3">✓</span> Photographer meets you at your hotel</li>
                </ul>

                <a href="/book?plan=sunrise" className="btn btn-ink btn-block">
                  Check Availability
                </a>
                <p className="text-xs text-center text-ink-500 mt-4">
                  * Monument entry tickets are not included in the photography fee.
                </p>
              </div>
            </div>
          </div>
        </div>

        <ContactForm />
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
                { name: 'Sunrise Photoshoot', url: `${SITE.url}/services/sunrise` },
              ]),
              webPageSchema({
                url: `${SITE.url}/services/sunrise`,
                name: 'Taj Mahal Sunrise Photoshoot',
                description: 'Premium sunrise photography at the Taj Mahal — 1.5–2 hours, 120+ photos, 3–5 reels, permit and skip-the-line included. Photographer meets you at your hotel.',
                image: `${SITE.url}${planImage('sunrise')}`,
                lastReviewed: LAST_UPDATED,
                speakableSelectors: ['.faq-answer', 'h1', 'h2'],
              }),
              serviceSchema(
                'Taj Mahal Sunrise Photoshoot',
                'Premium sunrise photography at the Taj Mahal. 1.5–2 hour session with 120+ photos, 3–5 reels, official permit, and skip-the-line guidance. The photographer meets you at your hotel; transport is not included.',
                120,
                '1.5–2 Hours',
                `${SITE.url}/services/sunrise`,
                `${SITE.url}${planImage('sunrise')}`,
              ),
              {
                ...faqSchema(sunriseFaqs),
                speakable: speakableSpec(['.faq-answer']),
              },
            ]),
          ),
        }}
      />
    </div>
  );
}
