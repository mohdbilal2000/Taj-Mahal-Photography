'use client';

import { createContext, useContext, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Globe } from 'lucide-react';
import type { LangNavEntry } from '@/lib/lang-nav';

const LangNavContext = createContext<LangNavEntry[]>([]);

export function LangNavProvider({ data, children }: { data: LangNavEntry[]; children: React.ReactNode }) {
  return <LangNavContext.Provider value={data}>{children}</LangNavContext.Provider>;
}

type Where = { plan?: string; guide?: string };

/** Which page is this, independent of language? */
function identify(path: string, data: LangNavEntry[]): { code: string; where: Where } {
  const parts = path.split('/').filter(Boolean);
  const entry = data.find((e) => e.code === parts[0]);
  if (!entry) {
    if (parts[0] === 'services' && parts[1]) return { code: 'en', where: { plan: parts[1] } };
    if (parts[0] === 'blog' && parts[1]) return { code: 'en', where: { guide: parts[1] } };
    return { code: 'en', where: {} };
  }
  if (parts[1] === 'guias' && parts[2]) {
    const en = Object.keys(entry.guides).find((k) => entry.guides[k] === parts[2]);
    return { code: entry.code, where: en ? { guide: en } : {} };
  }
  if (parts[1]) {
    const plan = Object.keys(entry.services).find((k) => entry.services[k] === parts[1]);
    return { code: entry.code, where: plan ? { plan } : {} };
  }
  return { code: entry.code, where: {} };
}

function hrefFor(target: string, where: Where, data: LangNavEntry[]): string {
  if (target === 'en') {
    if (where.plan) return `/services/${where.plan}`;
    if (where.guide) return `/blog/${where.guide}`;
    return '/';
  }
  const t = data.find((e) => e.code === target)!;
  if (where.plan && t.services[where.plan]) return `/${t.code}/${t.services[where.plan]}`;
  if (where.guide && t.guides[where.guide]) return `/${t.code}/guias/${t.guides[where.guide]}`;
  return `/${t.code}`;
}

/** A globe button that lists the languages and keeps the visitor on the same page. */
export default function LanguageMenu({ className = '' }: { className?: string }) {
  const data = useContext(LangNavContext);
  const pathname = usePathname() || '/';
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onDown = (e: MouseEvent) => box.current && !box.current.contains(e.target as Node) && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', onDown);
    };
  }, [open]);

  if (!data.length) return null;
  const here = identify(pathname, data);
  const items = [{ code: 'en', endonym: 'English', hreflang: 'en' }, ...data];

  return (
    <div ref={box} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label="Language"
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1 rounded-sm text-sm font-medium"
      >
        <Globe className="h-5 w-5" aria-hidden="true" />
        <span className="hidden text-xs uppercase tracking-wide lg:inline">{here.code}</span>
      </button>
      {open && (
        <ul className="absolute right-0 z-[60] mt-1 w-44 overflow-hidden rounded-md border border-marble-200 bg-white py-1 text-ink-900 shadow-lg">
          {items.map((item) => (
            <li key={item.code}>
              <Link
                href={hrefFor(item.code, here.where, data)}
                hrefLang={item.hreflang}
                lang={item.hreflang}
                aria-current={item.code === here.code ? 'true' : undefined}
                className={`flex min-h-[44px] items-center px-4 text-sm hover:bg-marble-50 ${
                  item.code === here.code ? 'font-semibold text-gold-700' : ''
                }`}
              >
                {item.endonym}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
