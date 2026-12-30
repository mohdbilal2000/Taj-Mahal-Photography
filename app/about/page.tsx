import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StickyWhatsApp from '@/components/StickyWhatsApp';
import MobileActionBar from '@/components/MobileActionBar';
import Image from 'next/image';
import Link from 'next/link';
import { Metadata } from 'next';
import { ShieldCheck, Award, MapPin, Users, Camera, Clock } from 'lucide-react';
import { TEAM, personNode } from '@/lib/team';
import { breadcrumbSchema, personSchema, webPageSchema, speakableSpec, graphSchema, jsonLd, SITE, LAST_UPDATED } from '@/lib/seo';

export const metadata: Metadata = {
  title: { absolute: 'About Taj Mahal Photography — Danish Iqbal & Mohd Bilal' },
  description: 'Meet the official government-licensed Taj Mahal photographer in Agra. Learn about the Archaeological Survey of India (ASI) certification, years of experience, and why international visitors trust our authorized photography services.',
  alternates: { canonical: `${SITE.url}/about` },
  openGraph: {
    title: 'About Our Licensed Photographer | Taj Mahal Photography',
    description: 'Meet the official government-licensed Taj Mahal photographer in Agra, India.',
    url: `${SITE.url}/about`,
    images: [{ url: SITE.image, width: 1200, height: 630, alt: 'Licensed Taj Mahal Photographer' }],
  },
};

const stats = [
  { label: 'Years of Experience', value: '10+' },
  { label: 'International Clients Served', value: '5,000+' },
  { label: 'Countries Represented', value: '80+' },
  // Reads from the same constant as the badge on the home page, so the two
  // figures can never contradict each other again.
  { label: 'Google Rating', value: `${SITE.googleRating} ★` },
];

const timeline = [
  { year: 'Certification', title: 'Government License Obtained', description: 'Passed the rigorous Archaeological Survey of India (ASI) examinations covering monument history, architecture, cultural heritage, and photography regulations.' },
  { year: 'Specialization', title: 'Taj Mahal Photography Focus', description: 'Dedicated practice to master every angle, lighting condition, and seasonal variation at the Taj Mahal and surrounding Mughal monuments.' },
  { year: 'Recognition', title: 'Trusted by Global Visitors', description: 'Built a reputation serving visitors from over 80 countries, with consistent five-star reviews praising professionalism and artistic vision.' },
  { year: 'Today', title: 'Premium Photography Service', description: 'Operating as one of the most sought-after licensed photographers in Agra, offering curated packages from sunrise shoots to full-day heritage tours.' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col pt-20 bg-ink-900">
      <Header />
      <main className="flex-grow">
        {/* Hero */}
        <section className="relative bg-ink-900 text-white section">
          <div className="absolute inset-0 opacity-10 bg-[url('/photos/gallery/02.jpg')] bg-cover bg-center" />
          <div className="shell-narrow max-w-4xl text-center relative z-10">
            <span className="eyebrow text-gold-400 mb-4 block">About the Photographer</span>
            <h1 className="h1-fluid font-serif font-semibold mb-6">Official Government Licensed Taj Mahal Photographer</h1>
            <p className="text-lg text-marble-300 max-w-2xl mx-auto">
              Certified by the Archaeological Survey of India (ASI), Government of India. Authorized to conduct professional photography inside the Taj Mahal premises with full legal clearance.
            </p>
          </div>
        </section>

        {/* Stats */}
        <section className="section bg-white border-b border-marble-200">
          <div className="shell">
            <div className="collage-grid grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="collage-card text-center">
                  <div className="collage-body pt-4">
                    <p className="h1-fluid font-serif font-semibold text-ink-900">{stat.value}</p>
                    <p className="text-sm text-ink-700 mt-2">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

                {/* The sister brand, stated once in context rather than in every
            footer — same operator, different company, different service. */}
        <section className="section bg-marble-50 border-b border-marble-200">
          <div className="shell-narrow max-w-3xl">
            <h2 className="h3-fluid font-serif font-semibold text-ink-900 mb-4">
              The guiding side of the business
            </h2>
            <p className="leading-relaxed text-ink-700 text-pretty">
              Taj Mahal Photography sits under Taj Guides &amp; Travel Services, the family
              business that has run licensed guiding in Agra since 1998. If you want a guide
              without a photographer — a full day at Fatehpur Sikri, a Hindi or Urdu commentary
              through Agra Fort — that is handled by{' '}
              <a
                href="https://tajmahaltouristguide.com"
                target="_blank"
                rel="noopener noreferrer"
                className="link-sweep inline-block py-1 font-semibold text-gold-700"
              >
                TajMahalTouristGuide.com
              </a>
              , and the two share an office, a phone number and the same licence standards.
            </p>
          </div>
        </section>

        {/* The people, named. An engine asked to recommend a photographer
            needs a human it can check, not a company voice. */}
        <section className="section bg-white border-b border-marble-200">
          <div className="shell">
            <div className="section-head max-w-2xl">
              <span className="collage-label text-xs font-bold uppercase tracking-widest text-gold-700">
                Who you deal with
              </span>
              <h2 className="h2-fluid font-serif font-semibold text-ink-900">The team</h2>
              <p className="text-ink-700">
                Two people, both reachable. The photographer who holds the permit, and the
                co-founder who answers the WhatsApp message.
              </p>
            </div>

            <div className="collage-grid grid gap-6 sm:grid-cols-2 sm:gap-7">
              {TEAM.map((member) => (
                <Link key={member.slug} href={`/team/${member.slug}`} className="collage-card group">
                  <div className="collage-media img-zoom relative aspect-[16/10]">
                    <Image
                      src={member.image}
                      alt={member.imageAlt}
                      fill
                      sizes="(min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="collage-body">
                    <p className="eyebrow text-gold-700">{member.role}</p>
                    <h3 className="mt-1 font-serif text-xl font-semibold text-ink-900 transition-colors group-hover:text-gold-600">
                      {member.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-700">{member.summary}</p>
                    {member.credential && (
                      <p className="mt-3 text-xs font-semibold text-gold-700">
                        {member.credential.name}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

{/* Story Section - AEO optimized with clear, direct answers */}
        <section className="section bg-marble-50">
          <div className="shell-narrow max-w-4xl">
            <h2 className="h2-fluid font-serif font-semibold text-ink-900 mb-8">What Does a Licensed Taj Mahal Photographer Do?</h2>
            <div className="prose prose-lg prose-slate max-w-none text-ink-700 space-y-6">
              <p>
                A government-licensed Taj Mahal photographer is a professional who has been officially certified by the Archaeological Survey of India (ASI), Government of India, after passing comprehensive examinations. This certification grants legal authorization to conduct professional photography sessions inside the Taj Mahal complex with professional equipment.
              </p>
              <p>
                The license requires demonstrating in-depth knowledge of the monument&apos;s history, Mughal architecture, conservation guidelines, visitor management, and photography regulations enforced by the Archaeological Survey of India (ASI).
              </p>

              <h3 className="font-serif text-2xl text-ink-900 mt-12 mb-4">What Is the Archaeological Survey of India (ASI)?</h3>
              <p>
                The Archaeological Survey of India (ASI) is the Government of India body, founded in 1861, that protects the country&apos;s nationally important monuments. It looks after the Taj Mahal and Agra Fort, and it decides who may work inside them and with what equipment. Its licence is the one that counts: it is what lets a photographer bring professional gear through security and shoot inside the monument legally.
              </p>

              <h3 className="font-serif text-2xl text-ink-900 mt-12 mb-4">Why Does the License Matter for Visitors?</h3>
              <p>
                Without a licensed photographer, visitors face a common problem: security personnel at the Taj Mahal gates will confiscate or deny entry to anyone carrying professional photography equipment such as tripods, extra lenses, or large camera bags. This means hiring an unlicensed photographer can result in a ruined experience.
              </p>
              <p>
                With a licensed photographer, visitors enjoy uninterrupted access, expert knowledge of the best angles and timing, and the assurance that every aspect of their photoshoot complies with monument regulations.
              </p>

              <h3 className="font-serif text-2xl text-ink-900 mt-12 mb-4">Our Approach to Photography</h3>
              <p>
                Every session is tailored to the visitor&apos;s needs. Whether it is a romantic sunrise shoot for a couple, a family vacation portrait, or a dramatic pre-wedding editorial, the goal is to create images that feel authentic, elegant, and worthy of the monument they are set against.
              </p>
              <p>
                Equipment includes professional full-frame cameras, a selection of prime and zoom lenses, and portable lighting when regulations permit. All photos are professionally captured and delivered within 48 to 72 hours via a private online gallery.
              </p>
            </div>
          </div>
        </section>

        {/* Journey Timeline */}
        <section className="section bg-white">
          <div className="shell-narrow max-w-4xl">
            <h2 className="h2-fluid font-serif font-semibold text-ink-900 mb-12 text-center">The Journey</h2>
            <div className="space-y-12">
              {timeline.map((item, i) => (
                <div key={i} className="flex gap-8">
                  <div className="flex-shrink-0 w-24 text-right">
                    <span className="text-gold-500 font-bold text-sm tracking-wider uppercase">{item.year}</span>
                  </div>
                  <div className="relative pl-8 border-l-2 border-marble-200 pb-4">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-gold-500" />
                    <h3 className="font-serif text-xl font-semibold text-ink-900 mb-2">{item.title}</h3>
                    <p className="text-ink-700">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section bg-ink-900 text-white text-center">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="h2-fluid font-serif font-semibold mb-6">Ready to Capture Your Taj Mahal Moment?</h2>
            <p className="text-marble-300 text-lg mb-10">Book an authorized photoshoot and experience the Taj Mahal through the lens of a certified professional.</p>
            <Link href="/book" className="btn btn-light btn-lg">
              Book Your Session
            </Link>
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
                { name: 'About', url: `${SITE.url}/about` },
              ]),
              webPageSchema({
                url: `${SITE.url}/about`,
                name: 'About the Photographer | Taj Mahal Photography',
                description: 'About the official government-licensed Taj Mahal photographer in Agra, India.',
                image: SITE.image,
                lastReviewed: LAST_UPDATED,
                speakableSelectors: ['h2', 'h3', '.prose p'],
              }),
              {
                ...personSchema(),
                mainEntityOfPage: { '@id': `${SITE.url}/about#webpage` },
              },
              // personSchema() is already the photographer's node, so only the
              // other members are added here — two nodes sharing an @id would
              // collide rather than describe two people.
              ...TEAM.filter((member) => member.slug !== 'danish-iqbal').map(personNode),
              {
                '@type': 'ProfilePage',
                '@id': `${SITE.url}/about#profile`,
                mainEntity: { '@id': `${SITE.url}/#photographer` },
                speakable: speakableSpec(['h2', 'h3']),
              },
            ]),
          ),
        }}
      />
    </div>
  );
}
