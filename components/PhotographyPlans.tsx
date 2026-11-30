'use client';

import GuideAddOn from './GuideAddOn';
import TangaRide from './TangaRide';
import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { Check } from 'lucide-react';
import Price from './Price';
import InrRateNote from './InrRateNote';
import { planImage } from '@/lib/images';
import { SITE } from '@/lib/seo';
import { fillRates, usdOf } from '@/lib/rates';

const plans = [
  {
    id: 'sunrise',
    name: 'Taj Mahal Sunrise',
    tagline: 'The Essential Experience',
    price: usdOf('sunrise'),
    duration: '1.5–2 Hours',
    description: 'Avoid the crowds and capture the Taj Mahal bathed in soft morning light. Your photographer meets you at your hotel and walks the morning with you.',
    aiSnippet: fillRates('The Taj Mahal sunrise photoshoot is a 1.5 to 2 hour session priced at {usd:sunrise} USD with more than 120 photos and 3 to 5 reels. The photographer meets you at your hotel; no car or transport is included. A government-licensed photographer is required for professional equipment entry.'),
    features: [
      'Official Photography Permit Included',
      '120+ Photos',
      '3–5 Reels (Solo / Couple / Family)',
      'Photographer Meets You at Your Hotel',
      'Customisable · 20% Advance Confirms Booking'
    ],
    bestFor: 'Couples, Solo Travelers, First-time Visitors'
  },
  {
    id: 'pre-wedding',
    name: 'Pre-Wedding & Couple',
    tagline: 'Editorial Romance',
    price: usdOf('pre-wedding'),
    fromPrice: true,
    duration: '2+ Hours',
    description: 'Editorial-style romantic portraits celebrating your love story against the ultimate monument of love.',
    aiSnippet: fillRates('Pre-wedding photography at the Taj Mahal starts from {usd:pre-wedding} USD for a 2+ hour session with more than 200 high-resolution photos, 30 professionally edited photos of your choice, and a 30-second cinematic video. Our licensed service includes authorized access to exclusive vantage points for uninterrupted romantic portraits.'),
    features: [
      'Official Photography Permit Included',
      '200+ High-Resolution Photos',
      '30 Edited Photos (You Choose Which)',
      '30 Second Cinematic Video',
      'Posing Direction & Creative Styling',
      'Customisable · 20% Advance Confirms Booking'
    ],
    bestFor: 'Engagements, Pre-Weddings, Anniversaries',
    popular: true
  },
  {
    id: 'taj-agra-fort',
    name: 'Taj Mahal + Agra Fort',
    tagline: 'The Heritage Trail',
    price: usdOf('taj-agra-fort'),
    duration: '5 Hours',
    description: 'A comprehensive visual journey covering both UNESCO World Heritage sites in their best respective lighting.',
    aiSnippet: 'Combining the Taj Mahal and Agra Fort in one photography package allows visitors to capture Mughal architecture from multiple perspectives, including the famous view of the Taj Mahal from the Fort\'s balconies.',
    features: [
      'Permits for Both Monuments',
      '250+ Natural High-Resolution Photos',
      'Sunrise at Taj, Morning at Fort',
      'Transportation between monuments',
      'Historical context during the shoot'
    ],
    bestFor: 'History Enthusiasts, Architecture Lovers'
  },
  {
    id: 'full-day',
    name: 'Full Day Agra Experience',
    tagline: 'The Ultimate Portfolio',
    price: usdOf('full-day'),
    duration: '8-10 Hours',
    description: 'Complete coverage of your Agra visit including Taj Mahal, Agra Fort, and Back Side of Taj Mahal.',
    aiSnippet: 'A full-day photography tour in Agra covers the Taj Mahal at sunrise, Agra Fort, and the back side of Taj Mahal. This comprehensive package provides a complete visual documentary of the city.',
    features: [
      'All Monument Permits Included',
      '350+ Natural High-Resolution Photos',
      'Taj Mahal, Agra Fort & Back Side of Taj Mahal',
      'Multiple Outfit Changes',
      '48-Hour Delivery',
      'Dedicated AC Transport'
    ],
    bestFor: 'Influencers, Content Creators, VIPs'
  }
];

export default function PhotographyPlans() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  // The per-plan summaries that used to print on the cards as "AI Summary:".
  // Same text, same purpose, read by the same engines — in the place built
  // for it. This component is server-rendered, so the block ships in the HTML
  // for crawlers that never execute JavaScript.
  const planSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Taj Mahal photography packages',
    itemListElement: plans.map((plan, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Service',
        name: plan.name,
        description: plan.aiSnippet,
        serviceType: 'Photography',
        provider: { '@id': `${SITE.url}/#business` },
        areaServed: { '@id': `${SITE.url}/#taj-mahal` },
        offers: {
          '@type': 'Offer',
          price: plan.price,
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          url: `${SITE.url}/services/${plan.id}`,
        },
      },
    })),
  };

  return (
    <section className="section bg-white" id="plans">
      <div className="shell" ref={sectionRef}>
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="collage-label text-gold-700 text-xs font-bold tracking-widest uppercase mb-3"
          >
            Photography Packages
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="h1-fluid font-serif font-semibold text-ink-900 mb-6"
          >
            Authorized Photoshoot Plans
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-ink-700 text-lg"
          >
            Transparent pricing for premium, government-licensed photography services.
            All plans include official permit authorization for professional equipment.
          </motion.p>
          <InrRateNote full className="mt-4" />
        </div>

        <div className="reveal reveal-stagger collage-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6 md:gap-7">
          {plans.map((plan, index) => (
            <div
              key={plan.id}
              className={`collage-card flex flex-col overflow-hidden ${
                plan.popular ? 'ring-2 ring-gold-500/40' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 bg-gold-500 text-white text-xs font-bold uppercase tracking-wider text-center py-1.5 z-10">
                  Most Popular
                </div>
              )}

              <div className="collage-media relative h-48 w-full">
                <Image
                  src={planImage(plan.id)}
                  alt={plan.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-ink-900/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="font-serif text-2xl font-semibold">
                    {plan.name}
                  </h3>
                  <p className="text-gold-400 text-sm font-medium">{plan.tagline}</p>
                </div>
              </div>

              <div className="collage-body flex-grow flex flex-col">
                <div className="mb-6">
                  <div className="flex items-end gap-2 mb-2">
                    <span className="text-3xl font-light text-ink-900">
                      <Price planId={plan.id} usd={plan.price} hideCode />
                    </span>
                    <span className="text-sm text-ink-500 mb-1">/ {plan.duration}</span>
                  </div>
                  <p className="text-ink-700 text-sm">
                    {plan.description}
                  </p>
                </div>

                <div className="mb-6 flex-grow">
                  <h4 className="text-xs font-bold text-ink-900 uppercase tracking-wider mb-3">
                    What&apos;s Included
                  </h4>
                  <ul className="space-y-2">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start text-sm text-ink-700">
                        <Check className="w-4 h-4 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto pt-6 border-t border-marble-200">
                  <p className="text-xs text-ink-500 mb-4">
                    <strong>Best for:</strong> {plan.bestFor}
                  </p>
                  <GuideAddOn planId={plan.id} compact className="mb-2" />
                  <TangaRide planId={plan.id} compact className="mb-4" />
                  <Link
                    href={`/book?plan=${plan.id}`}
                    className={`block w-full text-center py-3 px-4 rounded-sm text-sm font-medium transition-colors ${
                      plan.popular
                        ? 'bg-gold-500 text-ink-900 hover:bg-gold-600'
                        : 'border border-ink-900 text-ink-900 hover:bg-marble-100'
                    }`}
                  >
                    Check Availability
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(planSchema) }}
      />
    </section>
  );
}
