import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StickyWhatsApp from '@/components/StickyWhatsApp';
import MobileActionBar from '@/components/MobileActionBar';
import { Metadata } from 'next';
import { breadcrumbSchema, jsonLd, SITE } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Privacy Policy | Taj Mahal Photography',
  description:
    'How Taj Mahal Photography collects, uses and protects your personal information when you book a photoshoot or tour in Agra.',
  alternates: { canonical: `${SITE.url}/privacy` },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col pt-20 bg-ink-900">
      <Header />
      <main className="flex-grow bg-white">

        {/* Hero Banner */}
        <div className="bg-ink-900 text-white py-16">
          <div className="shell-narrow max-w-4xl text-center">
            <p className="text-gold-400 text-sm font-medium tracking-widest uppercase mb-3">
              Your privacy
            </p>
            <h1 className="h1-fluid font-serif font-semibold">
              Privacy Policy
            </h1>
            <p className="mt-4 text-marble-300 text-lg">
              Taj Mahal Photography — Agra, India
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="shell-narrow max-w-4xl py-16">
          <article className="prose prose-lg prose-slate max-w-none">

            <p className="text-ink-500 text-sm">Last updated: January 1, 2025</p>

            <p className="mt-6 text-ink-700 leading-relaxed">
              Taj Mahal Photography is committed to respecting and protecting your privacy.
              This Privacy Policy explains how we collect, use and protect your personal
              information when you use our website <strong>tajmahalphotography.com</strong> or
              book one of our photography services at the Taj Mahal, Agra, India.
            </p>

            {/* Section 1 */}
            <h2 className="font-serif text-2xl text-ink-900 mt-10 mb-4">
              1. Information we collect
            </h2>
            <p>
              When you make an enquiry or book our photography services, we may collect the
              following personal information:
            </p>
            <ul>
              <li>
                <strong>Contact details:</strong> Your full name, email address, WhatsApp
                number and nationality.
              </li>
              <li>
                <strong>Booking details:</strong> Preferred date, type of service, group size
                and any special requests or occasion details.
              </li>
              <li>
                <strong>Communication history:</strong> Messages exchanged through our contact
                form, WhatsApp or email about your booking.
              </li>
              <li>
                <strong>Photographs:</strong> Images captured during your photoshoot.
              </li>
              <li>
                <strong>Browsing data:</strong> Browser type, operating system, pages viewed
                and the date and time of access, so we can improve your experience.
              </li>
            </ul>

            {/* Section 2 */}
            <h2 className="font-serif text-2xl text-ink-900 mt-10 mb-4">
              2. How we use your information
            </h2>
            <p>We use your personal information only to:</p>
            <ul>
              <li>Process and confirm your photography booking.</li>
              <li>
                Communicate with you about the details, timing and logistics of your session.
              </li>
              <li>
                Deliver your photographs through a private, secure online gallery.
              </li>
              <li>
                Send follow-up messages related to your booking (for example, photo delivery
                notifications).
              </li>
              <li>Improve our services based on customer feedback.</li>
              <li>
                Send you information about our new offers, if you have expressly agreed to
                receive it.
              </li>
            </ul>

            {/* Section 3 */}
            <h2 className="font-serif text-2xl text-ink-900 mt-10 mb-4">
              3. Photo rights and intellectual property
            </h2>
            <p>We fully respect your image rights:</p>
            <ul>
              <li>
                You receive full personal-use rights to all the photographs delivered to you.
              </li>
              <li>
                We may ask for your written permission to use selected images in our
                portfolio, on our website or on social media.
              </li>
              <li>
                If you do not want your photos used for promotion, just tell us. We will fully
                respect your decision.
              </li>
              <li>We will never sell your photographs to third parties.</li>
            </ul>

            {/* Section 4 */}
            <h2 className="font-serif text-2xl text-ink-900 mt-10 mb-4">
              4. Sharing of data
            </h2>
            <p>
              We do not sell, trade or rent your personal information to third parties. Your
              data may be shared only with:
            </p>
            <ul>
              <li>
                Cloud storage providers used to deliver your photo gallery (encrypted and
                password protected).
              </li>
              <li>
                Payment providers, where applicable, solely to process a transaction.
              </li>
              <li>
                Distribution partners or travel operators directly involved in fulfilling your
                booking, and only your name and local contact details where needed (hotel for
                transfers, local phone number).
              </li>
            </ul>
            <p>
              Our partners are bound by a duty of confidentiality and are not permitted to use
              your data for any other purpose.
            </p>

            {/* Section 5 */}
            <h2 className="font-serif text-2xl text-ink-900 mt-10 mb-4">
              5. Data security
            </h2>
            <p>
              We use reasonable security measures to protect your personal information against
              unauthorised access, alteration or destruction. However, no method of
              transmission over the internet is 100% secure. If you have concerns about the
              security of your data, please contact us directly.
            </p>

            {/* Section 6 */}
            <h2 className="font-serif text-2xl text-ink-900 mt-10 mb-4">
              6. Data retention
            </h2>
            <p>
              We keep your personal information for up to 12 months after your session for
              delivery and follow-up purposes. Photo files are stored on our secure servers
              for up to 6 months, after which they are permanently deleted unless you ask for
              extended storage.
            </p>
            <p>
              We reserve the right to change or update this Privacy Policy at any time. Any
              change will be posted on this page with a revised date.
            </p>

            {/* Section 7 */}
            <h2 className="font-serif text-2xl text-ink-900 mt-10 mb-4">
              7. Your rights (GDPR &amp; international rights)
            </h2>
            <p>
              Under the General Data Protection Regulation (GDPR) and other applicable
              international privacy laws, you have the following rights:
            </p>
            <ul>
              <li>
                <strong>Right of access:</strong> Ask for access to the personal information
                we hold about you.
              </li>
              <li>
                <strong>Right to rectification:</strong> Ask us to correct inaccurate
                information.
              </li>
              <li>
                <strong>Right to erasure:</strong> Ask us to delete your personal data and
                your photographs.
              </li>
              <li>
                <strong>Withdrawal of consent:</strong> Withdraw, at any time, your consent to
                the promotional use of your images.
              </li>
              <li>
                <strong>Right to portability:</strong> Receive your data in a structured,
                machine-readable format.
              </li>
              <li>
                <strong>Right to object:</strong> Object to the use of your data for direct
                marketing.
              </li>
            </ul>
            <p>
              To exercise any of these rights, contact us by email or WhatsApp. We will answer
              your request within 30 days.
            </p>

            {/* Section 8 */}
            <h2 className="font-serif text-2xl text-ink-900 mt-10 mb-4">
              8. Cookies and tracking technologies
            </h2>
            <p>
              Our website may use essential cookies for basic functions. We do not use tracking
              cookies or third-party analytics that collect personally identifiable
              information.
            </p>
            <p>
              This site contains links to other sites. We are not responsible for the content
              or privacy practices of those third-party sites, and we encourage you to read the
              privacy policy of every site that collects information about you.
            </p>

            {/* Section 9 */}
            <h2 className="font-serif text-2xl text-ink-900 mt-10 mb-4">
              9. Social media
            </h2>
            <p>
              If you interact with our Facebook, Instagram or LinkedIn page, the information
              you share is governed by the privacy policies of those platforms. We encourage
              you to read them to understand how your data is handled there.
            </p>

            {/* Section 10 */}
            <h2 className="font-serif text-2xl text-ink-900 mt-10 mb-4">
              10. Contact us about your data
            </h2>
            <p>
              For any question about this Privacy Policy, or to exercise your data rights,
              please contact us:
            </p>
            <ul>
              <li>
                <strong>Email:</strong>{' '}
                <a href={`mailto:${SITE.email}`} className="text-gold-600 hover:underline">
                  {SITE.email}
                </a>
              </li>
              <li>
                <strong>WhatsApp:</strong>{' '}
                <a
                  href={`https://wa.me/${SITE.whatsapp}`}
                  className="text-gold-600 hover:underline"
                >
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <strong>Address:</strong> {SITE.address.street}, {SITE.address.city},{' '}
                {SITE.address.state}, India {SITE.address.zip}
              </li>
              <li>
                <strong>Website:</strong>{' '}
                <a href={SITE.url} className="text-gold-600 hover:underline">
                  {SITE.domain}
                </a>
              </li>
            </ul>

            <div className="mt-10 p-5 bg-gold-500/10 border border-gold-500/30 rounded-sm">
              <p className="text-sm text-gold-700 mb-0">
                <strong>Customer support, 24/7</strong> — Questions about your session or
                booking? Our team is available any time on WhatsApp at{' '}
                <a
                  href={`https://wa.me/${SITE.whatsapp}`}
                  className="font-semibold underline"
                >
                  {SITE.phoneDisplay}
                </a>.
              </p>
            </div>

          </article>
        </div>
      </main>

      <Footer />
      <StickyWhatsApp />
      <MobileActionBar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(breadcrumbSchema([
            { name: 'Home', url: SITE.url },
            { name: 'Privacy Policy', url: `${SITE.url}/privacy` },
          ])),
        }}
      />
    </div>
  );
}
