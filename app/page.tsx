import Link from 'next/link';
import { Metadata } from 'next';
import HeroShowcase from '../components/HeroShowcase';
import RouteLine from '../components/RouteLine';
import SunsetWidget from '../components/SunsetWidget';

export const metadata: Metadata = {
  title: 'Cloudpeak Shillong | Meghalaya, without the guesswork',
  description:
    'Independent Meghalaya travel notes by x3npai, a local in Shillong. Street-checked Sunday closures, shared-cab norms, cash rules, and event-night transport.',
  keywords: [
    'Shillong travel guide',
    'Meghalaya travel',
    'Winter Tales Shillong',
    'Dawki',
    'Sohra',
    'Mawlynnong',
    'Shillong Sunday open',
    'cloudpeak',
  ],
  alternates: {
    canonical: 'https://cloudpeak.in',
  },
  openGraph: {
    title: 'Cloudpeak Shillong | Meghalaya, without the guesswork',
    description:
      'Independent Meghalaya travel notes by x3npai, a local in Shillong. Street-checked Sunday closures, shared-cab norms, cash rules, and event-night transport.',
    url: 'https://cloudpeak.in',
    siteName: 'Cloudpeak',
    images: [
      {
        url: 'https://cloudpeak.in/images/dawki-umngot-hero.webp',
        width: 1200,
        height: 800,
        alt: 'Umngot River in Dawki, Meghalaya during clear winter season',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cloudpeak Shillong | Meghalaya, without the guesswork',
    description:
      'Independent Meghalaya travel notes by x3npai, a local in Shillong. Street-checked Sunday closures, shared-cab norms, cash rules, and event-night transport.',
    images: ['https://cloudpeak.in/images/dawki-umngot-hero.webp'],
  },
};

const decisions = [
  {
    venue: "Ward's Lake",
    when: 'Dec 17 to 19',
    line: 'Winter Tales, Rs 300 a day. Walk in from Police Bazar, under 1 km. Carry a government photo ID.',
  },
  {
    venue: 'Polo Grounds',
    when: 'Dec 12',
    line: 'Maverick City Music. Evening diversions around Polo and Lumjingshai. Pre-arrange your return.',
  },
  {
    venue: 'LARITI',
    when: 'Dec 12, 6 to 10 PM',
    line: 'OMI Live, about 7 to 9 km out. The 10 PM exit is the risk. Pre-arrange pickup before you leave town.',
  },
];

const coming = [
  {
    title: 'Winter Sohra, Dawki and Nongriat Timing Math',
    date: 'Coming Dec 7',
    desc: 'Why a 4:30 PM winter sunset breaks Google Maps itineraries, plus Dawki boat and commission cautions.',
  },
  {
    title: 'Shillong Sunday Open Audit',
    date: 'Coming Dec 8',
    desc: 'Places actually open on Sunday in Laitumkhrah and Police Bazar, plus verified attraction closed days.',
  },
  {
    title: 'Police Bazar Scams and Shared-Cab Corners',
    date: 'Coming Dec 8',
    desc: 'Touts, commission traps, the 2-wheeler ban alternatives, and real shared yellow-black taxi norms.',
  },
  {
    title: 'Cash and Zero-Network Realities',
    date: 'Coming Dec 9',
    desc: 'Working ATMs, small-note rules, and where signal drops in the Nongriat valley, Mawryngkhang, and Dawki.',
  },
  {
    title: 'Cab-Share Board',
    date: 'Coming next',
    desc: 'Free traveller-to-traveller cab-split board, moderated by x3npai. Social handles only, no phone numbers, no driver spam.',
  },
];

const faqs = [
  {
    q: 'How do you check a place?',
    a: 'I walk it, photograph the gate or signboard, and note the date. Dates, prices, and gate times come from official listings first, then from the walk. Anything I have not checked on foot is labelled unverified, and fixed in the corrections log when I do check it.',
  },
  {
    q: 'Do you book cabs, recommend drivers, or sell tours?',
    a: 'No. I do not own cabs, represent drivers, take hotel commissions, or run a shop network. Not having a cab fleet to protect is the only reason I can write honestly about touts and shared local taxis.',
  },
  {
    q: 'How can I trust anonymous notes from x3npai?',
    a: 'Do not trust a handle blindly. Check the Last checked date on each guide, the source links under it, and the real Shillong gate and street photos as they are added. Private identity, public evidence: that is the deal on this site.',
  },
];

export default function Home() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://cloudpeak.in/#organization',
        name: 'Cloudpeak',
        url: 'https://cloudpeak.in',
        logo: 'https://cloudpeak.in/images/dawki-umngot-hero.webp',
        email: 'cloudpeakindia@gmail.com',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Shillong',
          addressRegion: 'Meghalaya',
          addressCountry: 'IN',
        },
      },
      {
        '@type': 'WebSite',
        '@id': 'https://cloudpeak.in/#website',
        url: 'https://cloudpeak.in',
        name: 'Cloudpeak Shillong',
        publisher: {
          '@id': 'https://cloudpeak.in/#organization',
        },
      },
    ],
  };

  return (
    <div className="bg-cloudPaper text-pineInk">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />

      <HeroShowcase />

      {/* Field status strip */}
      <section id="field-status" className="bg-sohraTint border-b border-stoneBorder py-5 px-4 sm:px-6">
        <div className="max-w-wide mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <p className="eyebrow text-sohraAmber mb-1">
              Field status · Verified Dec 4, 2026
            </p>
            <p className="text-base text-pineInk font-medium leading-relaxed">
              Winter Tales starts Dec 17 at Ward&apos;s Lake. Dawki river is clearest Nov to Feb. Winter sunset is about 4:30 PM. Carry cash in Rs 50, Rs 100, and Rs 200 notes.
            </p>
          </div>
          <Link
            href="/shillong-december-events-notes"
            className="shrink-0 text-sm font-bold text-umngotTealDark underline underline-offset-4 hover:text-umngotTeal"
          >
            Check Dec 12 &amp; 17 rules
          </Link>
        </div>
      </section>

      {/* Live note feature */}
      <section id="live-note" className="py-16 sm:py-24 bg-cloudPaper">
        <div className="max-w-wide mx-auto px-4 sm:px-6">
          <p className="eyebrow text-umngotTeal mb-3">Field note 001 · Live</p>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-3">
              <h2 className="h-section text-pineInk">
                December Events Notes
              </h2>
              <p className="text-base sm:text-lg text-pineMuted leading-relaxed mt-4 max-w-measure">
                Dec 12 at Polo and LARITI, and Dec 17 to 19 Winter Tales at Ward&apos;s Lake.
                Walk, exit, and night return reality, with the gate rules people miss and the
                10 PM exit trap at New Shillong.
              </p>
              <div className="mt-6 space-y-3">
                {decisions.map((d) => (
                  <div key={d.venue} className="flex gap-4 bg-mistSurface border border-stoneBorder rounded-lg p-4">
                    <div className="shrink-0 w-28">
                      <p className="font-bold text-pineInk leading-snug">{d.venue}</p>
                      <p className="font-mono text-[11px] font-semibold tracking-wide text-sohraAmber mt-0.5">
                        {d.when}
                      </p>
                    </div>
                    <p className="text-base text-pineMuted leading-relaxed">{d.line}</p>
                  </div>
                ))}
              </div>
              <Link
                href="/shillong-december-events-notes"
                className="inline-flex items-center justify-center bg-umngotTeal text-white text-base font-semibold px-7 py-4 rounded-full hover:bg-umngotTealDark transition-colors mt-7"
              >
                Read the full note
              </Link>
            </div>
            <figure className="lg:col-span-2 reveal">
              <div className="photo-zoom rounded-xl border border-stoneBorder">
                <img
                  src="/images/wards-lake-winter.webp"
                  alt="Ward's Lake in Shillong during winter"
                  width={800}
                  height={450}
                  loading="lazy"
                  className="w-full aspect-[16/10] object-cover"
                />
              </div>
              <figcaption className="font-mono text-[11px] tracking-wide text-pineMuted mt-3 leading-relaxed">
                LOC: WARD&apos;S LAKE, SHILLONG · PHOTO: P.VARUN TEJA, WIKIMEDIA COMMONS (CC BY-SA 4.0) · GATE PHOTO COMING DEC 5
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* The land: static photo, no 3D model */}
      <section className="py-16 sm:py-24 bg-mistSurface border-y border-stoneBorder contour-bg">
        <div className="max-w-wide mx-auto px-4 sm:px-6">
          <p className="eyebrow text-umngotTeal mb-3">The land</p>
          <h2 className="h-section text-pineInk max-w-3xl">
            The hills, as they are.
          </h2>
          <p className="text-base sm:text-lg text-pineMuted leading-relaxed mt-4 max-w-measure">
            Clear winter water on the Umngot River in Dawki. Dawki river valley, Sohra plateau,
            Laitlum ridge: three places this hub covers, photographed, not rendered.
          </p>
          <figure className="rounded-xl overflow-hidden border border-stoneBorder mt-8 reveal">
            <div className="photo-zoom">
              <img
                src="/images/dawki-umngot-hero.webp"
                alt="Clear winter water on the Umngot River in Dawki, Meghalaya"
                loading="lazy"
                className="w-full h-[420px] md:h-[520px] object-cover"
              />
            </div>
            <figcaption className="font-mono text-[11px] tracking-wide text-pineMuted bg-cloudPaper px-4 py-3 border-t border-stoneBorder leading-relaxed">
              LOC: UMNGOT RIVER, DAWKI · PHOTO: ANKAN, WIKIMEDIA COMMONS (CC BY-SA 4.0) · RIVER CLEAREST NOV-FEB · BEST LIGHT 10:30 AM-1:30 PM
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Plan your trip: living trail line and sunset widget */}
      <section id="plan" className="py-16 sm:py-24 bg-cloudPaper">
        <div className="max-w-wide mx-auto px-4 sm:px-6">
          <p className="eyebrow text-umngotTeal mb-3">Plan your trip</p>
          <h2 className="h-section text-pineInk max-w-3xl">
            One road down the hills, four elevations.
          </h2>
          <p className="text-base sm:text-lg text-pineMuted leading-relaxed mt-4 max-w-measure">
            The route is the plan. Each stop changes what you carry, when you leave, and how you
            get back.
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 mt-10 items-start">
            <RouteLine />
            <SunsetWidget />
          </div>
        </div>
      </section>

      {/* Notes roadmap: one live, the rest clearly coming */}
      <section id="the-notes" className="py-16 sm:py-24 bg-mistSurface border-y border-stoneBorder">
        <div className="max-w-wide mx-auto px-4 sm:px-6">
          <p className="eyebrow text-umngotTeal mb-3">All notes</p>
          <h2 className="h-section text-pineInk">What is live, what is next.</h2>
          <p className="text-base sm:text-lg text-pineMuted leading-relaxed mt-4 max-w-measure">
            Every live note carries a last-checked date. Unpublished notes are marked coming soon,
            not verified. Nothing here is a promise about a place I have not walked yet.
          </p>

          <div className="mt-10">
            <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-umngotTealDark mb-4">
              Live now · 1 note
            </p>
            <Link
              href="/shillong-december-events-notes"
              className="block bg-cloudPaper border border-umngotTeal rounded-lg p-6 hover:shadow-lg transition-shadow duration-500 ease-expoOut"
            >
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span className="text-xs font-bold px-2.5 py-1 rounded bg-umngotTint text-umngotTealDark">
                  Live
                </span>
                <span className="text-xs font-semibold text-sohraAmber">Checked Dec 4, 2026</span>
              </div>
              <h3 className="font-display text-2xl font-semibold text-pineInk">December Events Notes</h3>
              <p className="text-base text-pineMuted leading-relaxed mt-2 max-w-measure">
                Dec 12 Polo and LARITI, and Dec 17 to 19 Winter Tales at Ward&apos;s Lake. Walk,
                exit, and night return reality.
              </p>
            </Link>
          </div>

          <div className="mt-10">
            <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-pineMuted mb-4">
              Coming next · Not yet verified
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {coming.map((guide) => (
                <div
                  key={guide.title}
                  className="bg-cloudPaper border border-stoneBorder rounded-lg p-5"
                >
                  <span className="text-xs font-bold px-2.5 py-1 rounded bg-mistSurface border border-stoneBorder text-pineMuted">
                    {guide.date}
                  </span>
                  <h3 className="text-lg font-bold text-pineInk leading-snug mt-3">
                    {guide.title}
                  </h3>
                  <p className="text-base text-pineMuted leading-relaxed mt-2">{guide.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Method and proof */}
      <section id="method" className="py-16 sm:py-24 bg-cloudPaper">
        <div className="max-w-wide mx-auto px-4 sm:px-6">
          <p className="eyebrow text-umngotTeal mb-3">Method and proof</p>
          <h2 className="h-section text-pineInk max-w-3xl">
            Private identity. Public evidence.
          </h2>
          <p className="text-base sm:text-lg text-pineMuted leading-relaxed mt-4 max-w-measure">
            Proof matters more than a brand name. Here are the ground rules for every page on
            cloudpeak.in.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            <div className="bg-mistSurface border border-stoneBorder rounded-lg p-6">
              <h3 className="text-base font-bold text-umngotTealDark mb-2">
                How a place gets checked
              </h3>
              <p className="text-base text-pineMuted leading-relaxed">
                Official listings first, then a walk with a phone camera. Verified means I saw it.
                Observed means a listed source says it. Unverified means neither yet, and it is
                labelled that way.
              </p>
            </div>

            <div className="bg-mistSurface border border-stoneBorder rounded-lg p-6">
              <h3 className="text-base font-bold text-umngotTealDark mb-2">
                Independent recommendations
              </h3>
              <p className="text-base text-pineMuted leading-relaxed">
                I do not own cabs, represent drivers, take hotel commissions, or run a shop
                network. No affiliate links or paid products live right now. When they arrive,
                they will be labelled as paid, and a guide stays useful with the links removed.
              </p>
            </div>

            <div className="bg-mistSurface border border-stoneBorder rounded-lg p-6">
              <h3 className="text-base font-bold text-umngotTealDark mb-2">
                Corrections, in public
              </h3>
              <p className="text-base text-pineMuted leading-relaxed">
                Every live note carries a corrections log. If a timing or fare is wrong, email{' '}
                <a
                  href="mailto:cloudpeakindia@gmail.com"
                  className="font-semibold text-umngotTeal underline underline-offset-2 hover:text-umngotTealDark"
                >
                  cloudpeakindia@gmail.com
                </a>{' '}
                and it gets fixed and logged.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-24 bg-mistSurface border-t border-stoneBorder">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <p className="eyebrow text-umngotTeal mb-3">Questions</p>
          <h2 className="h-section text-pineInk mb-8">
            Quick questions
          </h2>

          <div className="space-y-4">
            {faqs.map((item) => (
              <div
                key={item.q}
                className="bg-cloudPaper border border-stoneBorder rounded-lg p-5 sm:p-6"
              >
                <h3 className="text-lg font-bold text-pineInk mb-2">{item.q}</h3>
                <p className="text-base text-pineMuted leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>

          <p className="text-base text-pineMuted mt-8">
            Questions or corrections:{' '}
            <a
              href="mailto:cloudpeakindia@gmail.com"
              className="font-semibold text-umngotTeal underline underline-offset-2 hover:text-umngotTealDark"
            >
              cloudpeakindia@gmail.com
            </a>
            {' '}·{' '}
            <Link href="/about" className="font-semibold text-umngotTeal underline underline-offset-2 hover:text-umngotTealDark">
              Why this site is called Cloudpeak
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
