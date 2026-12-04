'use client';

import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';
import { motion, useInView } from 'motion/react';
import { Send, CheckCircle, MessageCircle, Clock, Users, Sunrise, Sun, CloudSun, Sunset, MapPin, CalendarRange } from 'lucide-react';
import { PLANS, TIMING_SLOTS, TRAVEL_CITIES, TRAVEL_DAYS, planById, offersGuideAddOn, offersTangaRide, GUIDE_ADDON_USD } from '@/lib/plans';
import { usdOf } from '@/lib/rates';

const TIMING_ICONS: Record<string, typeof Sun> = {
  sunrise: Sunrise,
  forenoon: CloudSun,
  afternoon: Sun,
  sunset: Sunset,
};

const GUEST_OPTIONS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13+'];

/** Owner's personal WhatsApp — every inquiry is redirected here pre-filled. */
const OWNER_WHATSAPP = '918393010125';
/** Owner's inbox — a copy of every inquiry is emailed here via FormSubmit
 *  (no backend needed; the first submission triggers a one-time activation
 *  email from formsubmit.co that must be confirmed). */
const GUIDE_AGREEMENT = 'We agree that on the day we will have either no tour guide, or only the guide arranged by Taj Mahal Photography.';
const OWNER_EMAIL = 'mb9400900@gmail.com';

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [selectedPlan, setSelectedPlan] = useState('sunrise');
  const [timing, setTiming] = useState('sunrise');
  const [cities, setCities] = useState<string[]>(['Agra']);
  const [addGuide, setAddGuide] = useState(false);
  const [addTanga, setAddTanga] = useState(false);

  const toggleCity = (city: string) => {
    setCities((prev) =>
      prev.includes(city) ? prev.filter((c) => c !== city) : [...prev, city],
    );
  };
  const [waLink, setWaLink] = useState('');
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  // Preselect the plan from /book?plan=<id> (set by the quick-book rail and
  // every "Check Availability" button). Read from location directly so the
  // component stays prerender-safe without a Suspense boundary.
  useEffect(() => {
    const planParam = new URLSearchParams(window.location.search).get('plan');
    // On /services/<slug> pages (form embedded below the fold) default to that service.
    const slugMatch = window.location.pathname.match(/^\/services\/([^/]+)\/?$/);
    const candidate = planParam ?? slugMatch?.[1];
    const plan = planById(candidate);
    if (plan) {
      setSelectedPlan(plan.id);
      if (new URLSearchParams(window.location.search).get('guide') === '1' && offersGuideAddOn(plan.id)) {
        setAddGuide(true);
      }
      if (new URLSearchParams(window.location.search).get('tanga') === '1' && offersTangaRide(plan.id)) {
        setAddTanga(true);
      }
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');

    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const nationality = formData.get('nationality') as string;
    const whatsapp = formData.get('whatsapp') as string;
    const email = formData.get('email') as string;
    const guests = formData.get('guests') as string;
    const ages = formData.get('ages') as string;
    const date = formData.get('date') as string;
    const message = formData.get('message') as string;
    const days = (formData.get('days') as string) || '';

    const plan = planById(selectedPlan);
    const timingSlot = TIMING_SLOTS.find((t) => t.id === timing);
    const needsRoute = Boolean(plan?.needsRoute);
    const guideAdded = addGuide && offersGuideAddOn(selectedPlan);
    const guideLine = `Licensed guide add-on (+$${GUIDE_ADDON_USD} USD per booking)`;
    const tangaAdded = addTanga && offersTangaRide(selectedPlan);
    const tangaLine = 'Tanga ride (charged extra, price to be confirmed on WhatsApp)';
    const routeCities = cities.length ? cities.join(', ') : 'Not specified';

    const text = [
      `*New Booking Inquiry – Taj Mahal Photography*`,
      ``,
      `*Package:* ${plan ? `${plan.name} (${plan.fromPrice ? 'from ' : ''}$${plan.price} USD)` : selectedPlan}`,
      ...(guideAdded ? [`*Add-on:* ${guideLine}`] : []),
      ...(tangaAdded ? [`*Add-on:* ${tangaLine}`] : []),
      `*Guide policy:* ${GUIDE_AGREEMENT}`,
      `*Preferred Date:* ${date}`,
      `*Preferred Timing:* ${timingSlot?.label ?? timing} (exact hour flexible)`,
      `*Guests:* ${guests}`,
      `*Ages:* ${ages || 'Not specified'}`,
      ...(needsRoute
        ? [`*Cities of Travel:* ${routeCities}`, `*Number of Days:* ${days || 'Not specified'}`]
        : []),
      ``,
      `*Name:* ${name}`,
      `*Nationality:* ${nationality}`,
      `*WhatsApp:* ${whatsapp}`,
      `*Email:* ${email || 'Not provided'}`,
      `*Additional Details:* ${message || 'None'}`,
    ].join('\n');

    const waUrl = `https://wa.me/${OWNER_WHATSAPP}?text=${encodeURIComponent(text)}`;

    setWaLink(waUrl);

    // Email a copy of the inquiry in the background. `keepalive` lets the
    // request finish even after the browser switches to the WhatsApp app and
    // backgrounds this tab, which used to cancel it.
    fetch(`https://formsubmit.co/ajax/${OWNER_EMAIL}`, {
      method: 'POST',
      keepalive: true,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        _subject: `New Booking Inquiry — ${plan ? plan.name : selectedPlan} — ${name}`,
        _template: 'table',
        Package: plan ? `${plan.name} (${plan.fromPrice ? 'from ' : ''}$${plan.price} USD)` : selectedPlan,
        ...(guideAdded ? { 'Add-on': guideLine } : {}),
        ...(tangaAdded ? { 'Add-on (tanga)': tangaLine } : {}),
        'Guide policy': GUIDE_AGREEMENT,
        'Preferred Date': date,
        'Preferred Timing': `${timingSlot?.label ?? timing} (exact hour flexible)`,
        Guests: guests,
        Ages: ages || 'Not specified',
        ...(needsRoute
          ? { 'Cities of Travel': routeCities, 'Number of Days': days || 'Not specified' }
          : {}),
        Name: name,
        Nationality: nationality,
        WhatsApp: whatsapp,
        Email: email || 'Not provided',
        'Additional Details': message || 'None',
        ...(email ? { _replyto: email } : {}),
      }),
    }).catch(() => {
      // Email copy is best-effort; WhatsApp remains the primary channel.
    });

    // Open WhatsApp inside the click itself. From a timer it counts as a popup,
    // which iOS Safari and most in-app browsers block silently — so the guest
    // saw a success screen while nothing had been sent anywhere.
    window.open(waUrl, '_blank');
    setStatus('success');
  };

  const leftColumnVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.15,
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94] as const,
      },
    }),
  };

  const rightColumnVariants = {
    hidden: { opacity: 0, x: 30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        delay: 0.3,
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94] as const,
      },
    },
  };

  const inputClass =
    'w-full px-4 py-3 border border-marble-200 rounded-sm focus:ring-2 focus:ring-gold-500 focus:border-gold-500 outline-none transition-colors';

  return (
    <section ref={sectionRef} className="section bg-ink-900 text-white" id="book">
      <div className="shell">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* LEFT COLUMN - Info Side */}
          <div>
            <motion.span
              className="text-gold-400 text-sm font-bold tracking-widest uppercase mb-2 block"
              variants={leftColumnVariants}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              custom={0}
            >
              Secure Your Date
            </motion.span>

            <motion.h2
              className="h1-fluid font-serif font-semibold mb-6"
              variants={leftColumnVariants}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              custom={1}
            >
              Book Your Authorized Photoshoot
            </motion.h2>

            <motion.p
              className="text-marble-300 mb-8 text-lg"
              variants={leftColumnVariants}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              custom={2}
            >
              Due to government regulations, I can only take a limited number of
              clients per day. Please inquire early to secure your preferred date
              and time.
            </motion.p>

            <motion.div
              className="bg-white/5 border border-white/10 backdrop-blur-sm p-6 rounded-sm mb-8"
              variants={leftColumnVariants}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              custom={3}
            >
              <div className="flex items-center gap-3 mb-2">
                <MessageCircle className="w-5 h-5 text-gold-400" />
                <h3 className="font-serif text-xl font-semibold text-gold-400">
                  Limited Daily Permits
                </h3>
              </div>
              <p className="text-sm text-marble-300">
                To maintain the quality of experience and adhere to monument
                guidelines, I accept maximum 2 shoots per day (Sunrise and
                Sunset).
              </p>
            </motion.div>

            <motion.div
              className="bg-white/5 border border-white/10 backdrop-blur-sm p-6 rounded-sm mb-8"
              variants={leftColumnVariants}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              custom={4}
            >
              <div className="flex items-center gap-3 mb-2">
                <Clock className="w-5 h-5 text-gold-400" />
                <h3 className="font-serif text-xl font-semibold text-gold-400">
                  Why No Exact Hours?
                </h3>
              </div>
              <p className="text-sm text-marble-300">
                Sunrise and sunset shift through the year, so you only pick a
                part of the day — sunrise, forenoon, afternoon or sunset. We
                confirm the exact meeting time on WhatsApp once your date is
                locked in.
              </p>
            </motion.div>

            <motion.div
              className="flex items-center gap-2 text-sm text-ink-400 italic"
              variants={leftColumnVariants}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              custom={5}
            >
              <MessageCircle className="w-4 h-4 text-gold-400 flex-shrink-0" />
              <p>
                * We aim to respond to all inquiries within 10 minutes during
                business hours via WhatsApp.
              </p>
            </motion.div>
          </div>

          {/* RIGHT COLUMN - Form */}
          <motion.div
            className="bg-white text-ink-900 p-8 rounded-sm shadow-2xl"
            variants={rightColumnVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            {status === 'success' ? (
              <motion.div
                className="h-full flex flex-col items-center justify-center text-center py-12"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <motion.div
                  className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    type: 'spring',
                    stiffness: 200,
                    damping: 15,
                    delay: 0.2,
                  }}
                >
                  <CheckCircle className="w-8 h-8" />
                </motion.div>
                <h3 className="font-serif text-2xl font-semibold mb-2">
                  One last step: press Send
                </h3>
                <p className="text-ink-700 max-w-sm">
                  WhatsApp should have opened with your details already filled in.
                  Tap <strong>Send</strong> there and I will reply within about ten
                  minutes to confirm the date.
                </p>
                {/* The message is only a draft until it is sent, and a blocked
                    popup or a missing app leaves nothing at all — so the way
                    back into it stays on screen. */}
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-lg mt-6"
                >
                  Open WhatsApp again
                </a>
                <p className="mt-4 text-xs text-ink-500">
                  Prefer email? Write to{' '}
                  <a className="link-sweep font-semibold text-gold-700" href="mailto:info@tajmahalphotography.com">
                    info@tajmahalphotography.com
                  </a>
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-8 text-gold-600 font-medium hover:underline"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Package */}
                <div>
                  <label
                    htmlFor="service"
                    className="block text-sm font-medium text-ink-700 mb-1"
                  >
                    Package *
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={selectedPlan}
                    onChange={(e) => setSelectedPlan(e.target.value)}
                    className={`${inputClass} bg-white`}
                  >
                    {PLANS.map((plan) => (
                      <option key={plan.id} value={plan.id}>
                        {plan.name} — {plan.fromPrice ? 'from ' : ''}${plan.price} USD
                      </option>
                    ))}
                  </select>
                  {planById(selectedPlan) && (
                    <p className="text-xs text-ink-500 mt-1.5">
                      {planById(selectedPlan)!.tagline} · {planById(selectedPlan)!.duration}
                    </p>
                  )}
                </div>

                {offersGuideAddOn(selectedPlan) && (
                  <div className="rounded-sm border border-gold-500/50 bg-[#fbf7ec] p-4">
                    <label className="flex cursor-pointer items-start gap-3">
                      <input
                        type="checkbox"
                        checked={addGuide}
                        onChange={(e) => setAddGuide(e.target.checked)}
                        className="mt-1 h-4 w-4 accent-[#C9A227]"
                      />
                      <span className="text-sm text-ink-800">
                        <strong>Add a licensed guide, +${GUIDE_ADDON_USD} per booking</strong>
                        <span className="mt-1 block text-xs text-ink-600">
                          With you at Agra Fort, Mehtab Bagh and Itmad-ud-Daulah. Inside the Taj Mahal a
                          guide is not permitted alongside a photographer. Your details and photos stay
                          private and are never sold to third parties.
                        </span>
                      </span>
                    </label>
                  </div>
                )}

                {offersTangaRide(selectedPlan) && (
                  <div className="rounded-sm border border-gold-500/50 bg-[#fbf7ec] p-4">
                    <label className="flex cursor-pointer items-start gap-3">
                      <input
                        type="checkbox"
                        checked={addTanga}
                        onChange={(e) => setAddTanga(e.target.checked)}
                        className="mt-1 h-4 w-4 accent-[#C9A227]"
                      />
                      <span className="text-sm text-ink-800">
                        <strong>Add a tanga ride (charged extra)</strong>
                        <span className="mt-1 block text-xs text-ink-600">
                          A traditional horse-drawn carriage ride with your photographer. Not included in the
                          package price; we confirm the exact extra charge and route on WhatsApp first.
                        </span>
                      </span>
                    </label>
                  </div>
                )}

                {/* Date + Guests */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="date"
                      className="block text-sm font-medium text-ink-700 mb-1"
                    >
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      required
                      className={inputClass}
                    />
                    <p className="text-xs text-ink-400 mt-1">Taj Mahal is closed on Fridays</p>
                  </div>
                  <div>
                    <label
                      htmlFor="guests"
                      className="block text-sm font-medium text-ink-700 mb-1"
                    >
                      <span className="inline-flex items-center gap-1">
                        <Users className="w-3.5 h-3.5" /> Number of Guests *
                      </span>
                    </label>
                    <select id="guests" name="guests" required className={`${inputClass} bg-white`}>
                      {GUEST_OPTIONS.map((n) => (
                        <option key={n} value={n}>
                          {n} {n === '1' ? 'guest' : 'guests'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Timing chips */}
                <div>
                  <span className="block text-sm font-medium text-ink-700 mb-2">
                    Preferred Timing *
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" role="radiogroup" aria-label="Preferred timing">
                    {TIMING_SLOTS.map((slot) => {
                      const Icon = TIMING_ICONS[slot.id] ?? Sun;
                      const active = timing === slot.id;
                      return (
                        <button
                          key={slot.id}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => setTiming(slot.id)}
                          className={`flex flex-col items-center gap-1 px-2 py-3 rounded-sm border text-xs font-medium transition-all ${
                            active
                              ? 'border-gold-500 bg-gold-500/10 text-ink-900 ring-1 ring-gold-500'
                              : 'border-marble-200 text-ink-700 hover:border-gold-400 hover:bg-marble-50'
                          }`}
                        >
                          <Icon className={`w-5 h-5 ${active ? 'text-gold-600' : 'text-ink-400'}`} />
                          {slot.label}
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-xs text-ink-400 mt-1.5">
                    {TIMING_SLOTS.find((t) => t.id === timing)?.hint} — exact hour confirmed on
                    WhatsApp, since sunrise/sunset times change with the season.
                  </p>
                </div>

                {/* Route: cities + days (transport / multi-day plans only) */}
                {planById(selectedPlan)?.needsRoute && (
                  <div className="bg-marble-50 border border-marble-200 rounded-sm p-4 space-y-4">
                    <div>
                      <span className="block text-sm font-medium text-ink-700 mb-2">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" /> Cities of Travel *
                        </span>
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {TRAVEL_CITIES.map((city) => {
                          const active = cities.includes(city);
                          return (
                            <button
                              key={city}
                              type="button"
                              aria-pressed={active}
                              onClick={() => toggleCity(city)}
                              className={`px-3 py-2 rounded-full border text-xs font-medium transition-all ${
                                active
                                  ? 'border-gold-500 bg-gold-500/10 text-ink-900 ring-1 ring-gold-500'
                                  : 'border-marble-200 bg-white text-ink-700 hover:border-gold-400'
                              }`}
                            >
                              {city}
                            </button>
                          );
                        })}
                      </div>
                      <p className="text-xs text-ink-400 mt-1.5">
                        Tap all the cities you want covered — other cities can go in the details box.
                      </p>
                    </div>
                    <div>
                      <label
                        htmlFor="days"
                        className="block text-sm font-medium text-ink-700 mb-1"
                      >
                        <span className="inline-flex items-center gap-1">
                          <CalendarRange className="w-3.5 h-3.5" /> Number of Days *
                        </span>
                      </label>
                      <select id="days" name="days" className={`${inputClass} bg-white`}>
                        {TRAVEL_DAYS.map((d) => (
                          <option key={d} value={d}>
                            {d} {d === '1' ? 'day' : 'days'}
                          </option>
                        ))}
                      </select>
                      <p className="text-xs text-ink-400 mt-1">
                        Starting from ${usdOf('transport-guide')} for one day in Agra — we confirm the exact quote for
                        your cities and days on WhatsApp before you commit.
                      </p>
                    </div>
                  </div>
                )}

                {/* Name + Nationality */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-ink-700 mb-1"
                    >
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      autoComplete="name"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="nationality"
                      className="block text-sm font-medium text-ink-700 mb-1"
                    >
                      Nationality *
                    </label>
                    <input
                      type="text"
                      id="nationality"
                      name="nationality"
                      required
                      autoComplete="country-name"
                      placeholder="e.g. United States"
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* WhatsApp + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="whatsapp"
                      className="block text-sm font-medium text-ink-700 mb-1"
                    >
                      WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      id="whatsapp"
                      name="whatsapp"
                      required
                      autoComplete="tel"
                      placeholder="+1 234 567 8900"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-ink-700 mb-1"
                    >
                      Email <span className="text-ink-400">(optional)</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      autoComplete="email"
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Ages */}
                <div>
                  <label
                    htmlFor="ages"
                    className="block text-sm font-medium text-ink-700 mb-1"
                  >
                    Guest Ages <span className="text-ink-400">(optional)</span>
                  </label>
                  <input
                    type="text"
                    id="ages"
                    name="ages"
                    placeholder="e.g. 2 adults, children aged 5 and 8"
                    className={inputClass}
                  />
                  <p className="text-xs text-ink-400 mt-1">
                    Helps us pace the session — children under 15 enter the Taj Mahal free.
                  </p>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-ink-700 mb-1"
                  >
                    Additional Details <span className="text-ink-400">(optional)</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    placeholder="Special requests, outfit changes, accessibility needs, hotel name for pickup..."
                    className={`${inputClass} resize-none`}
                  ></textarea>
                </div>

                <p className="text-xs leading-relaxed text-ink-600">
                  By sending this you agree that on the day we will have either no tour guide, or only the guide
                  arranged by Taj Mahal Photography.{' '}
                  <Link href="/guide-policy" className="font-semibold text-gold-700 underline-offset-2 hover:underline">
                    Why we ask
                  </Link>
                </p>

                <motion.button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="btn btn-gold btn-lg btn-block disabled:opacity-70"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {status === 'submitting' ? (
                    <>
                      <motion.span
                        className="w-5 h-5 border-2 border-ink-900/30 border-t-ink-900 rounded-full inline-block"
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 0.8,
                          repeat: Infinity,
                          ease: "linear" as const,
                        }}
                      />
                      Sending...
                    </>
                  ) : (
                    <>
                      Check Availability on WhatsApp
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </motion.button>
                <p className="text-xs text-center text-ink-400">
                  Submitting opens WhatsApp with your inquiry pre-filled and also emails a
                  copy to our booking desk, so nothing gets missed. No payment is taken on
                  this website.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
