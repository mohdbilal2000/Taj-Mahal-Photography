import Image from 'next/image';
import Link from 'next/link';
import { offersTangaRide, TANGA_PHOTO } from '@/lib/plans';

/**
 * "Add a tanga ride", on the plans that can carry it. The price is deliberately
 * not on the page: it is charged extra and agreed on WhatsApp for the date and
 * the route, so the card says exactly that instead of quoting a number nobody
 * has agreed to.
 *
 * `compact` is the one-line version for plan cards.
 */
export default function TangaRide({
  planId,
  compact = false,
  className = '',
}: {
  planId: string;
  compact?: boolean;
  className?: string;
}) {
  if (!offersTangaRide(planId)) return null;
  const href = `/book?plan=${planId}&tanga=1`;

  if (compact) {
    return (
      <p className={`text-xs leading-snug text-ink-700 ${className}`}>
        Optional tanga ride, charged extra.{' '}
        <Link href={href} className="font-semibold text-gold-700 underline-offset-2 hover:underline">
          Add when booking
        </Link>
      </p>
    );
  }

  return (
    <div className={`overflow-hidden rounded-sm border border-gold-500/50 bg-[#fbf7ec] ${className}`}>
      <div className="grid sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div className="relative aspect-[4/3] sm:aspect-auto sm:min-h-[12rem]">
          <Image
            src={TANGA_PHOTO}
            alt="Two guests seated in a lit-up, flower-decorated tanga carriage at night in Agra"
            fill
            sizes="(min-width: 640px) 300px, 100vw"
            className="object-cover"
          />
        </div>
        <div className="p-5">
          <p className="mb-1.5 text-xs font-bold uppercase tracking-widest text-gold-700">
            Optional · charged extra
          </p>
          <p className="font-serif text-xl font-semibold text-ink-900">Add a tanga ride</p>
          <p className="mt-2 leading-relaxed text-ink-800">
            End the session the old Agra way, in a traditional horse-drawn tanga, with your photographer
            alongside. It is not part of the package price. Tell us you would like it and we confirm
            the exact extra charge, the route and the time on WhatsApp before you pay anything.
          </p>
          <Link href={href} className="btn btn-gold btn-sm mt-4">
            Book with a tanga ride
          </Link>
        </div>
      </div>
    </div>
  );
}
