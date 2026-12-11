import { LOCALES } from './i18n';
import { localeServices } from './i18n-services';
import { GUIDES } from './guides';

/**
 * What the language menu needs to send a visitor to the same page in another
 * language. Built on the server, so the translated copy never reaches the
 * client bundle; only these slugs do.
 */
export type LangNavEntry = {
  code: string;
  endonym: string;
  hreflang: string;
  /** plan id -> translated service slug */
  services: Record<string, string>;
  /** English guide slug -> translated guide slug (only where a translation exists) */
  guides: Record<string, string>;
};

// Hindi stays reachable by URL and from the footer, but is not offered here:
// the site is built for international visitors.
const OFFERED = LOCALES.filter((l) => l.code !== 'hi');

export function buildLangNav(): LangNavEntry[] {
  return OFFERED.map((l) => ({
    code: l.code,
    endonym: l.endonym,
    hreflang: l.hreflang,
    services: Object.fromEntries(localeServices(l.code).map((s) => [s.planId, s.slug])),
    guides: Object.fromEntries(
      ((GUIDES as Record<string, { enSlug: string; slug: string }[]>)[l.code] ?? []).map((g) => [g.enSlug, g.slug]),
    ),
  }));
}
