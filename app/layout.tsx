import type { Metadata, Viewport } from 'next';
import { Inter, Cormorant_Garamond, Caveat } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import ScrollReveal from '@/components/ScrollReveal';
import { SITE } from '@/lib/seo';
import { CurrencyProvider } from '@/lib/currency';
import { LangNavProvider } from '@/components/LanguageMenu';
import { buildLangNav } from '@/lib/lang-nav';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

/** Handwritten captions on the guest-moment cards. */
const caveat = Caveat({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-hand',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-serif',
});

/**
 * Curated keyword set. Google ignores <meta name="keywords"> entirely;
 * Bing/Yandex still parse it but treat large dumps as a negative quality
 * signal. The long-tail (200+ phrasings) is now covered by visible page
 * content, the FAQ schema, the on-page Quick Answer blocks and /llms.txt
 * — not by stuffing them into <head>.
 */
const KEYWORDS = [
  'Taj Mahal photographer',
  'licensed Taj Mahal photographer',
  'government licensed photographer Taj Mahal',
  'Taj Mahal photoshoot',
  'Taj Mahal sunrise photoshoot',
  'pre-wedding photography Taj Mahal',
  'Taj Mahal couple photoshoot',
  'Taj Mahal family photography',
  'Taj Mahal photography permit',
  'Agra photographer',
  'photographer in Agra',
  'Taj Mahal tour from Delhi',
  'same day Taj Mahal tour from Delhi',
  'Delhi to Agra sunrise tour',
  'private Taj Mahal tour with photographer',
  'luxury Taj Mahal tour Innova',
  'luxury Taj Mahal tour Urbania',
  'Taj Mahal tour with guide and photographer',
  'Taj Mahal Agra Fort tour',
  'skip the line Taj Mahal tour',
  'best time for Taj Mahal photography',
  'is photography allowed inside Taj Mahal',
  'how to book Taj Mahal photographer',
  'best Taj Mahal photographer in Agra',
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  generator: 'Next.js',
  keywords: KEYWORDS,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  formatDetection: { telephone: true, email: true, address: true },
  // Only the canonical is inherited. Language alternates are declared per
  // page, by the page that actually has translations — see app/page.tsx and
  // the service pages.
  alternates: {
    canonical: SITE.url,
  },
  openGraph: {
    type: 'website',
    locale: SITE.locale,
    alternateLocale: ['en_GB', 'en_IN'],
    url: SITE.url,
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    images: [
      {
        url: SITE.image,
        width: 1200,
        height: 630,
        alt: 'Taj Mahal Photography — Official Licensed Photographer in Agra',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE.title,
    description: SITE.description,
    images: [SITE.image],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  category: 'Photography',
  classification: 'Tourism, Photography, Travel',
  other: {
    'geo.region': 'IN-UP',
    'geo.placename': 'Agra, Uttar Pradesh, India',
    'geo.position': `${SITE.geo.lat};${SITE.geo.lng}`,
    'ICBM': `${SITE.geo.lat}, ${SITE.geo.lng}`,
    'distribution': 'global',
    'rating': 'general',
    'revisit-after': '7 days',
    'language': 'en',
    'coverage': 'Worldwide',
    'target': 'all',
    'HandheldFriendly': 'True',
    'MobileOptimized': '320',
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-title': SITE.name,
    'application-name': SITE.name,
    'theme-color': '#1A1A1A',
    'msapplication-TileColor': '#1A1A1A',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAFAFA' },
    { media: '(prefers-color-scheme: dark)', color: '#1A1A1A' },
  ],
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable} ${caveat.variable}`}>
      <head>
        {/* Machine-readable entry points: a feed for anything that polls for
            changes, and the two plain-text files AI crawlers look for. */}
        <link
          rel="alternate"
          type="application/rss+xml"
          title={`${SITE.name} — Guides`}
          href={`${SITE.url}/rss.xml`}
        />
        <link rel="alternate" type="text/plain" title="llms.txt" href={`${SITE.url}/llms.txt`} />
        <link
          rel="alternate"
          type="text/plain"
          title="llms-full.txt"
          href={`${SITE.url}/llms-full.txt`}
        />

        <meta name="geo.region" content="IN-UP" />
        <meta name="geo.placename" content="Agra, Uttar Pradesh, India" />
        <meta name="geo.position" content={`${SITE.geo.lat};${SITE.geo.lng}`} />
        <meta name="ICBM" content={`${SITE.geo.lat}, ${SITE.geo.lng}`} />
        {/* Sections below the fold reveal via motion, which renders its initial
            opacity:0 into the server HTML. Without JS that content would stay
            invisible, so force it visible when scripts do not run. */}
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="font-sans bg-[#FAFAFA] text-[#1A1A1A] antialiased" suppressHydrationWarning>
        <ScrollReveal />
        <LangNavProvider data={buildLangNav()}>
          <CurrencyProvider>{children}</CurrencyProvider>
        </LangNavProvider>
        <Analytics />
      </body>
    </html>
  );
}
