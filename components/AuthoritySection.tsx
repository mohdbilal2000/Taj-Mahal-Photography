'use client';

import { ShieldCheck, Award, Camera, Clock } from 'lucide-react';

const FEATURES = [
  {
    icon: ShieldCheck,
    title: 'Government licensed',
    description: 'Certified by the Archaeological Survey of India (ASI) after the full examination, not a tout with a camera.',
  },
  {
    icon: Award,
    title: 'Authorised access',
    description: 'A permit holder may work inside the complex with professional equipment. Nobody else may.',
  },
  {
    icon: Camera,
    title: 'Professional gear',
    description: 'Full-frame bodies and prime lenses — the kit security turns back at the gate without a permit.',
  },
  {
    icon: Clock,
    title: '48–72 hour delivery',
    description: 'Every frame in full resolution, edited, in a private gallery before your next stop.',
  },
];

/**
 * The licence, in four cards.
 *
 * It used to be a hairline grid two columns wide, which on a 360px phone put
 * four words on a line and read like a spreadsheet. These are mounted the way
 * the rest of the site is, and they go to one column where two would cramp.
 */
export default function AuthoritySection() {
  return (
    <section className="section bg-white">
      <div className="shell">
        <div className="section-head mx-auto max-w-2xl text-center">
          <span className="collage-label text-xs font-bold uppercase tracking-widest text-gold-700">
            Why it matters
          </span>
          <h2 className="h2-fluid font-serif font-semibold text-ink-900 text-balance">
            Why choose a licensed photographer?
          </h2>
          <p className="text-ink-700 text-pretty">
            Not everyone with a camera is allowed to work inside the Taj Mahal. The permit is the
            difference between a session that runs to plan and one that ends at the security gate.
          </p>
        </div>

        <div className="reveal reveal-stagger collage-grid grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-4">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;

            return (
              <div key={feature.title} className="collage-card h-full">
                <div className="collage-body pt-4">
                  <Icon className="mb-4 h-6 w-6 text-gold-600" strokeWidth={1.5} />
                  <h3 className="font-serif text-lg font-semibold leading-snug text-ink-900">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-700 text-pretty">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Who the ASI is, and why its licence is the one that counts. */}
        <div className="mx-auto mt-12 max-w-4xl rounded-sm border border-gold-500/40 bg-marble-50 p-6 sm:p-9">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-700">
            The authority behind the permit
          </span>
          <h3 className="mt-2 font-serif text-2xl font-semibold text-ink-900 text-balance">
            Archaeological Survey of India (ASI)
          </h3>
          <p className="mt-3 text-ink-700 text-pretty">
            The Archaeological Survey of India is the Government of India body, founded in 1861,
            that protects the country&apos;s nationally important monuments. It looks after the Taj
            Mahal and Agra Fort, and it decides who may work inside them and with what equipment.
          </p>
          <ul className="mt-4 grid gap-3 text-sm text-ink-700 sm:grid-cols-3">
            <li>
              <strong className="block text-ink-900">It sets the rules</strong>
              Tripods, multiple lenses and flash inside the complex need its permission.
            </li>
            <li>
              <strong className="block text-ink-900">It licenses the photographer</strong>
              Our lead photographer holds an ASI licence, so we shoot inside the monument legally.
            </li>
            <li>
              <strong className="block text-ink-900">It protects your session</strong>
              No stop at the gate, no fines, no gear taken away. The shoot runs to plan.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
