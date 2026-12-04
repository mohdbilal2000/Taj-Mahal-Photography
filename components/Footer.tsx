import Link from 'next/link';
import { Instagram, Mail, Phone, MapPin, Camera, Linkedin, Facebook } from 'lucide-react';
import { SITE } from '@/lib/seo';
import { LOCALES } from '@/lib/i18n';
import { usdOf } from '@/lib/rates';

export default function Footer() {
  return (
    <footer className="bg-ink-900 text-white pt-20 pb-8 pb-action-bar 2xl:pb-0">
      {/* Gold accent line */}
      <div className="h-1 bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500" />

      <div className="shell mt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-10 md:mb-16">
          {/* Column 1 — Logo & Description */}
          <div>
            <Link href="/" className="flex flex-col items-start mb-6">
              <span className="font-serif text-2xl font-bold tracking-tight text-white uppercase">
                Taj Mahal
              </span>
              <span className="text-[10px] tracking-[0.2em] text-gold-400 uppercase">
                Photography
              </span>
            </Link>
            <p className="text-sm text-ink-400 leading-relaxed mb-6">
              Official Government Licensed Taj Mahal Photographer in Agra.
              Authorized for Photography Inside Taj Mahal. Trusted by
              International Visitors.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com/taj.mahal.photography"
                target="_blank"
                rel="me noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-w-[44px] min-h-[44px] text-ink-400 hover:text-white transition-colors"
                aria-label="Follow on Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/taj-mahal-photography-3a9ab0296/"
                target="_blank"
                rel="me noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-w-[44px] min-h-[44px] text-ink-400 hover:text-white transition-colors"
                aria-label="Connect on LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://www.facebook.com/share/19m7nwKSSQ/?mibextid=wwXIfr"
                target="_blank"
                rel="me noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-w-[44px] min-h-[44px] text-ink-400 hover:text-white transition-colors"
                aria-label="Follow on Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Column 2 — Services */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6 text-gold-400">
              Services
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/services/sunrise"
                  className="inline-flex items-center min-h-[40px] text-ink-400 hover:text-white transition-colors"
                >
                  Sunrise Photoshoot
                </Link>
              </li>
              <li>
                <Link
                  href="/services/couple"
                  className="inline-flex items-center min-h-[40px] text-ink-400 hover:text-white transition-colors"
                >
                  Couple Photography
                </Link>
              </li>
              <li>
                <Link
                  href="/services/pre-wedding"
                  className="inline-flex items-center min-h-[40px] text-ink-400 hover:text-white transition-colors"
                >
                  Pre-Wedding Shoot
                </Link>
              </li>
              <li>
                <Link
                  href="/services/guided-photo-tour-small"
                  className="inline-flex items-center min-h-[40px] text-ink-400 hover:text-white transition-colors"
                >
                  Guide + Photo · Small Group (from ${usdOf('guided-photo-tour-small')})
                </Link>
              </li>
              <li>
                <Link
                  href="/services/guided-photo-tour-large"
                  className="inline-flex items-center min-h-[40px] text-ink-400 hover:text-white transition-colors"
                >
                  Guide + Photo · Large Group (from ${usdOf('guided-photo-tour-large')})
                </Link>
              </li>
              <li>
                <Link
                  href="/plans"
                  className="inline-flex items-center min-h-[40px] text-gold-400 hover:text-white transition-colors"
                >
                  All plans &amp; prices
                </Link>
              </li>
              <li>
                <Link
                  href="/services/romantic-couple-shoot"
                  className="inline-flex items-center min-h-[40px] text-ink-400 hover:text-white transition-colors"
                >
                  Romantic Couple Shoot (${usdOf('romantic-couple-shoot')})
                </Link>
              </li>
              <li>
                <Link
                  href="/services/solo-photoshoot"
                  className="inline-flex items-center min-h-[40px] text-ink-400 hover:text-white transition-colors"
                >
                  Solo Portrait Photoshoot (from ${usdOf('solo-photoshoot')})
                </Link>
              </li>
              <li>
                <Link
                  href="/services/transport-guide"
                  className="inline-flex items-center min-h-[40px] text-ink-400 hover:text-white transition-colors"
                >
                  Transport + Guide (from ${usdOf('transport-guide')})
                </Link>
              </li>
              <li>
                <Link
                  href="/services/sunrise-luxury-innova"
                  className="inline-flex items-center min-h-[40px] text-ink-400 hover:text-white transition-colors"
                >
                  Sunrise Luxury Tour (Innova)
                </Link>
              </li>
              <li>
                <Link
                  href="/services/sunrise-luxury-urbania"
                  className="inline-flex items-center min-h-[40px] text-ink-400 hover:text-white transition-colors"
                >
                  Sunrise Luxury Urbania Tour
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 — Information */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6 text-gold-400">
              Information
            </h3>
            <ul className="space-y-3 text-sm">
              {/* The two pages people actually buy from were missing here. */}
              <li>
                <Link
                  href="/services"
                  className="inline-flex items-center min-h-[40px] text-ink-400 hover:text-white transition-colors"
                >
                  Services &amp; prices
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center min-h-[40px] text-ink-400 hover:text-white transition-colors"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/permit-guide"
                  className="inline-flex items-center min-h-[40px] text-ink-400 hover:text-white transition-colors"
                >
                  Permit Guide
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="inline-flex items-center min-h-[40px] text-ink-400 hover:text-white transition-colors"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="inline-flex items-center min-h-[40px] text-ink-400 hover:text-white transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="inline-flex items-center min-h-[40px] text-ink-400 hover:text-white transition-colors"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/payment" className="inline-flex items-center min-h-[40px] text-ink-400 hover:text-white transition-colors">
                  Payment Methods
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="inline-flex items-center min-h-[40px] text-ink-400 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="inline-flex items-center min-h-[40px] text-ink-400 hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4 — Contact */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6 text-gold-400">
              Contact
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start text-ink-400">
                <MapPin className="h-4 w-4 mr-3 mt-0.5 flex-shrink-0 text-gold-400" />
                <span>
                  {SITE.address.street},
                  <br />
                  {SITE.address.city}, {SITE.address.state} {SITE.address.zip}, India
                  <br />
                  <span className="mt-2 block text-xs text-ink-500">
                    Guests meet us at {SITE.meetingPoint}
                  </span>
                  <a
                    href={SITE.googleBusiness}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="mt-1 inline-flex min-h-[32px] items-center gap-1 text-gold-400 transition-colors hover:text-gold-300"
                  >
                    Find us on Google Maps →
                  </a>
                </span>
              </li>
              <li className="flex items-center text-ink-400">
                <Phone className="h-4 w-4 mr-3 flex-shrink-0 text-gold-400" />
                <a href="tel:+918393010125" className="inline-flex items-center min-h-[36px] hover:text-white transition-colors">+91 83930 10125</a>
              </li>
              <li className="flex items-center text-ink-400">
                <Mail className="h-4 w-4 mr-3 flex-shrink-0 text-gold-400" />
                <a href="mailto:info@tajmahalphotography.com" className="inline-flex min-h-[36px] items-center break-all hover:text-white transition-colors">info@tajmahalphotography.com</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Languages — a visitor who searched in their own language can stay in it */}
        <div className="border-t border-white/10 pt-8 mb-8 text-center">
          <p className="text-xs text-ink-500 mb-3">Also available in</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs">
            {LOCALES.map((locale) => (
              <Link
                key={locale.code}
                href={`/${locale.code}`}
                hrefLang={locale.hreflang}
                lang={locale.hreflang}
                className="inline-flex min-w-[2.75rem] items-center justify-center px-1 min-h-[36px] text-ink-400 hover:text-white transition-colors"
              >
                {locale.endonym}
              </Link>
            ))}
          </div>
        </div>

        <p className="mb-6 text-center text-xs leading-relaxed text-ink-400">
          On the day of your tour or shoot we have either no tour guide, or only the licensed guide we arrange.{' '}
          <Link href="/guide-policy" className="underline underline-offset-2 hover:text-white">
            Why we ask
          </Link>
        </p>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-ink-500">
          <p>
            &copy; {new Date().getFullYear()} Taj Mahal Photography. All rights
            reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link
              href="/privacy"
              className="inline-flex items-center min-h-[36px] hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link href="/terms" className="inline-flex items-center min-h-[36px] hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
