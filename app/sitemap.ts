import { MetadataRoute } from 'next';
import { SITE } from '@/lib/seo';
import { POSTS } from '@/lib/blog';
import { GUIDES } from '@/lib/guides';
import { GUIDE_UI, type GuideLang } from '@/lib/guide-ui';
import { LOCALES } from '@/lib/i18n';
import { localeServices, serviceAlternates } from '@/lib/i18n-services';
import { localeAlternates } from '@/lib/i18n';
import { TEAM } from '@/lib/team';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString();

  return [
    {
      url: SITE.url,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
      // hreflang in the sitemap as well as in the head: it is the signal
      // Google treats as authoritative, and it costs nothing here.
      alternates: { languages: { ...localeAlternates(SITE.url), 'x-default': SITE.url } },
    },
    {
      url: `${SITE.url}/services`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE.url}/services/sunrise`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
      alternates: { languages: { ...serviceAlternates('sunrise', SITE.url), 'x-default': `${SITE.url}/services/sunrise` } },
    },
    {
      url: `${SITE.url}/services/couple`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
      alternates: { languages: { ...serviceAlternates('couple', SITE.url), 'x-default': `${SITE.url}/services/couple` } },
    },
    {
      url: `${SITE.url}/services/pre-wedding`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
      alternates: { languages: { ...serviceAlternates('pre-wedding', SITE.url), 'x-default': `${SITE.url}/services/pre-wedding` } },
    },
    {
      url: `${SITE.url}/services/taj-agra-fort`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
      alternates: { languages: { ...serviceAlternates('taj-agra-fort', SITE.url), 'x-default': `${SITE.url}/services/taj-agra-fort` } },
    },
    {
      url: `${SITE.url}/services/full-day`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
      alternates: { languages: { ...serviceAlternates('full-day', SITE.url), 'x-default': `${SITE.url}/services/full-day` } },
    },
    {
      url: `${SITE.url}/services/guided-photo-tour-small`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.85,
      alternates: { languages: { ...serviceAlternates('guided-photo-tour-small', SITE.url), 'x-default': `${SITE.url}/services/guided-photo-tour-small` } },
    },
    ...(Object.keys(GUIDES) as GuideLang[]).flatMap((lang) => [
      {
        url: `${SITE.url}${GUIDE_UI[lang].base}`,
        lastModified: now,
        changeFrequency: 'monthly' as const,
        priority: 0.7,
      },
      ...GUIDES[lang].map((g) => ({
        url: `${SITE.url}${GUIDE_UI[lang].base}/${g.slug}`,
        lastModified: new Date(g.updated),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
        alternates: {
          languages: { [lang]: `${SITE.url}${GUIDE_UI[lang].base}/${g.slug}`, en: `${SITE.url}/blog/${g.enSlug}` },
        },
      })),
    ]),
    {
      url: `${SITE.url}/plans`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE.url}/services/romantic-couple-shoot`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${SITE.url}/services/solo-photoshoot`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${SITE.url}/services/guided-photo-tour-large`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.85,
      alternates: { languages: { ...serviceAlternates('guided-photo-tour-large', SITE.url), 'x-default': `${SITE.url}/services/guided-photo-tour-large` } },
    },
    {
      url: `${SITE.url}/services/transport-guide`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.85,
      alternates: { languages: { ...serviceAlternates('transport-guide', SITE.url), 'x-default': `${SITE.url}/services/transport-guide` } },
    },
    {
      url: `${SITE.url}/services/sunrise-luxury-innova`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
      alternates: { languages: { ...serviceAlternates('sunrise-luxury-innova', SITE.url), 'x-default': `${SITE.url}/services/sunrise-luxury-innova` } },
    },
    {
      url: `${SITE.url}/services/winter-fog-photoshoot`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${SITE.url}/services/golden-triangle-tour`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${SITE.url}/services/last-minute-golden-triangle`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${SITE.url}/services/taj-fort-ada-point-couple`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${SITE.url}/services/sunrise-luxury-urbania`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
      alternates: { languages: { ...serviceAlternates('sunrise-luxury-urbania', SITE.url), 'x-default': `${SITE.url}/services/sunrise-luxury-urbania` } },
    },
    {
      url: `${SITE.url}/book`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE.url}/portfolio`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${SITE.url}/permit-guide`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE.url}/faq`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${SITE.url}/about`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.6,
    },
    {
      url: `${SITE.url}/blog`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    // Translated landing pages — one per language, each self-canonical.
    ...LOCALES.map((locale) => ({
      url: `${SITE.url}/${locale.code}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      alternates: { languages: { ...localeAlternates(SITE.url), 'x-default': SITE.url } },
    })),
    // Every translated service page: /<locale>/<localized-slug>.
    ...LOCALES.flatMap((locale) =>
      localeServices(locale.code).map((service) => ({
        url: `${SITE.url}/${locale.code}/${service.slug}`,
        lastModified: now,
        changeFrequency: 'monthly' as const,
        priority: 0.75,
        alternates: {
          languages: {
            ...serviceAlternates(service.planId, SITE.url),
            'x-default': `${SITE.url}/services/${service.planId}`,
          },
        },
      })),
    ),
    // The people behind the business — the pages an answer engine needs in
    // order to name a human rather than a company.
    ...TEAM.map((member) => ({
      url: `${SITE.url}/team/${member.slug}`,
      lastModified: now,
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
    // Every article, newest change first — the blog is a real surface now.
    ...POSTS.map((post) => ({
      url: `${SITE.url}/blog/${post.slug}`,
      lastModified: new Date(post.updated).toISOString(),
      changeFrequency: 'monthly' as const,
      priority: 0.65,
    })),
    {
      url: `${SITE.url}/payment`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: `${SITE.url}/privacy`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${SITE.url}/terms`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];
}
