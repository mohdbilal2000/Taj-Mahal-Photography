'use client';

import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { Check, Car, Bus, MapPin, ShieldCheck, Ticket, Camera, Sunrise } from 'lucide-react';
import { fillRates } from '@/lib/rates';

const tours = [
  {
    id: 'sunrise-luxury-innova',
    name: 'Taj Mahal Sunrise Luxury Tour',
    tagline: 'Private Innova · Couples & Families',
    price: fillRates('From {usd:sunrise-luxury-innova} per person'),
    duration: 'Same Day · 14–16 Hours',
    route: 'Delhi / NCR → Agra → Delhi / NCR',
    vehicle: 'Private Toyota Innova',
    icon: Car,
    image: '/photos/gallery/11.jpg',
    description:
      'A premium same-day sunrise tour from Delhi/NCR to Agra in a private Toyota Innova. Includes a government-licensed guide, a licensed photographer, monument tickets, a private golf cart inside the Taj Mahal complex, and a security escort to skip the line.',
    aiSnippet:
      fillRates('A same-day private sunrise tour from Delhi/NCR to Agra covering the Taj Mahal and Agra Fort with a Toyota Innova, a Ministry of Tourism licensed guide and Archaeological Survey of India (ASI) licensed photographer, monument tickets, a private golf cart, and skip-the-line security assistance — priced from {usd:sunrise-luxury-innova} USD per person for couples and families.'),
    bestFor: 'Couples, Families (up to 6 guests)',
    monuments: ['Taj Mahal', 'Agra Fort'],
    features: [
      'Round-trip private Toyota Innova from Delhi/NCR',
      'Ministry of Tourism licensed guide',
      'Archaeological Survey of India (ASI) licensed photographer',
      'Private golf cart inside Taj Mahal complex',
      'Skip-the-line entry with security escort',
      'Taj Mahal & Agra Fort monument tickets included',
      'Sunrise arrival at Taj Mahal east gate',
    ],
  },
  {
    id: 'sunrise-luxury-urbania',
    name: 'Taj Mahal Sunrise Luxury Urbania',
    tagline: 'Force Urbania · Families & Groups',
    price: fillRates('From {usd:sunrise-luxury-urbania} per person'),
    duration: 'Same Day · 14–16 Hours',
    route: 'Delhi / NCR → Agra → Delhi / NCR',
    vehicle: 'Private Force Urbania (Luxury Coach)',
    icon: Bus,
    image: '/photos/gallery/41.jpg',
    description:
      'The same luxury sunrise experience scaled up for larger families and groups. Travel from Delhi/NCR to Agra in a private Force Urbania coach with reclining seats, government-licensed guide and photographer, monument tickets, a private golf cart, and skip-the-line security assistance.',
    aiSnippet:
      fillRates('A same-day private sunrise tour from Delhi/NCR to Agra in a Force Urbania luxury coach for larger families and groups. Covers the Taj Mahal and Agra Fort with a Ministry of Tourism licensed guide and Archaeological Survey of India (ASI) licensed photographer, monument tickets, a private golf cart, and a security escort to skip the line — priced from {usd:sunrise-luxury-urbania} USD per person.'),
    bestFor: 'Families & Groups (up to 13 guests)',
    monuments: ['Taj Mahal', 'Agra Fort'],
    features: [
      'Round-trip private Force Urbania luxury coach',
      'Ministry of Tourism licensed guide',
      'Archaeological Survey of India (ASI) licensed photographer',
      'Private golf cart inside Taj Mahal complex',
      'Skip-the-line entry with security escort',
      'Taj Mahal & Agra Fort monument tickets included',
      'Reclining seats, A/C and Wi-Fi onboard',
    ],
    popular: true,
  },
];

export default function LuxuryTours() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section className="section bg-ink-900 text-white" id="luxury-tours">
      <div className="shell" ref={sectionRef}>
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-gold-400 text-sm font-bold tracking-widest uppercase mb-2 block"
          >
            Same-Day Luxury Tours from Delhi
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="h1-fluid font-serif font-semibold mb-6"
          >
            Sunrise Luxury Tours: Delhi to Agra
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-marble-300 text-lg"
          >
            Wake up in Delhi, watch the sun rise over the Taj Mahal, and return the same evening.
            Every tour is fully managed by our team: private vehicle, government-licensed guide and
            photographer, monument tickets, golf cart inside the complex, and a security escort to
            skip the line.
          </motion.p>
        </div>

        <div className="reveal reveal-stagger collage-grid grid grid-cols-1 lg:grid-cols-2 gap-8">
          {tours.map((tour, index) => {
            const Icon = tour.icon;
            return (
              <div
                key={tour.id}
                className={`collage-card flex flex-col overflow-hidden text-ink-900 ${
                  tour.popular ? 'ring-2 ring-gold-500/40' : ''
                }`}
              >
                {tour.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-gold-500 text-ink-900 text-xs font-bold uppercase tracking-wider text-center py-1.5 z-10">
                    Best for Groups
                  </div>
                )}

                <div className="collage-media relative h-56 w-full">
                  <Image
                    src={tour.image}
                    alt={tour.name}
                    fill
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="collage-body flex-grow flex flex-col md:px-3">
                  <div className="flex items-center gap-2 text-gold-700 text-[11px] font-bold uppercase tracking-widest">
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    <span>{tour.tagline}</span>
                  </div>
                  <h3 className="mt-2 mb-4 h3-fluid font-serif font-semibold leading-tight text-ink-900 text-pretty">
                    {tour.name}
                  </h3>
                  <div className="flex items-end gap-2 mb-1">
                    <span className="text-4xl font-light">
                      {tour.price}
                    </span>
                    <span className="text-sm text-ink-500 mb-1.5">/ tour · starting price, confirmed on WhatsApp</span>
                  </div>
                  <p className="text-xs text-ink-500 mb-5">{tour.duration}</p>

                  <p className="text-ink-700 text-sm mb-6">
                    {tour.description}
                  </p>

                  <div className="grid grid-cols-2 gap-3 mb-6 text-xs">
                    <div className="flex items-start gap-2 bg-marble-50 border border-marble-200 p-3 rounded">
                      <MapPin className="w-4 h-4 text-gold-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-ink-900 uppercase tracking-wider mb-0.5">Route</p>
                        <p className="text-ink-700">{tour.route}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 bg-marble-50 border border-marble-200 p-3 rounded">
                      <Icon className="w-4 h-4 text-gold-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-ink-900 uppercase tracking-wider mb-0.5">Vehicle</p>
                        <p className="text-ink-700">{tour.vehicle}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 bg-marble-50 border border-marble-200 p-3 rounded">
                      <Sunrise className="w-4 h-4 text-gold-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-ink-900 uppercase tracking-wider mb-0.5">Monuments</p>
                        <p className="text-ink-700">{tour.monuments.join(' + ')}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 bg-marble-50 border border-marble-200 p-3 rounded">
                      <Ticket className="w-4 h-4 text-gold-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-ink-900 uppercase tracking-wider mb-0.5">Tickets</p>
                        <p className="text-ink-700">Included</p>
                      </div>
                    </div>
                  </div>

                  <div className="mb-6 flex-grow">
                    <h4 className="text-xs font-bold text-ink-900 uppercase tracking-wider mb-3">
                      What&apos;s Included
                    </h4>
                    <ul className="space-y-2">
                      {tour.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start text-sm text-ink-700">
                          <Check className="w-4 h-4 text-gold-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto pt-6 border-t border-marble-200">
                    <div className="flex flex-wrap items-center gap-3 mb-4 text-xs text-ink-500">
                      <span className="inline-flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-gold-500" />
                        Govt. licensed guide
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Camera className="w-3.5 h-3.5 text-gold-500" />
                        Govt. licensed photographer
                      </span>
                    </div>
                    <p className="text-xs text-ink-500 mb-4">
                      <strong>Best for:</strong> {tour.bestFor}
                    </p>
                    <Link
                      href={`/book?plan=${tour.id}`}
                      className={`block w-full text-center py-3 px-4 rounded-sm text-sm font-medium transition-colors ${
                        tour.popular
                          ? 'bg-gold-500 text-ink-900 hover:bg-gold-400'
                          : 'bg-ink-900 text-white hover:bg-ink-800'
                      }`}
                    >
                      Check Availability
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center text-xs text-ink-400 mt-10 max-w-2xl mx-auto"
        >
          Both tours are operated by our team with a guide and photographer licensed by the
          Archaeological Survey of India (ASI), Government of India. Pickup and drop available across Delhi, Noida,
          Gurugram, Ghaziabad and Faridabad.
        </motion.p>
      </div>
    </section>
  );
}
