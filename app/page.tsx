import Link from 'next/link';
import { Metadata } from 'next';
import HeroShowcase from '../components/HeroShowcase';
import MarqueeStrip from '../components/MarqueeStrip';

export const metadata: Metadata = {
  title: 'Cloudpeak Shillong | Anti-Scam and DIY Local Notes',
  description:
    'Straight, street-checked notes for DIY travellers visiting Shillong and Meghalaya, by x3npai, a local in Shillong. Sunday closures, real cab prices, cash and network reality, Dawki and Sohra timing.',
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
    title: 'Cloudpeak Shillong | Anti-Scam and DIY Local Notes',
    description:
      'Straight, street-checked notes for DIY travellers visiting Shillong and Meghalaya, by x3npai, a local in Shillong.',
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
    title: 'Cloudpeak Shillong | Anti-Scam and DIY Local Notes',
    description:
      'Straight, street-checked notes for DIY travellers visiting Shillong and Meghalaya, by x3npai, a local in Shillong.',
    images: ['https://cloudpeak.in/images/dawki-umngot-hero.webp'],
  },
};

const guides = [
  {
    status: 'Live',
    title: 'December Events Notes',
    desc: "Dec 12 Polo and LARITI, and Dec 17 to 19 Winter Tales at Ward's Lake. Walk, exit, and night return reality.",
    href: '/shillong-december-events-notes',
    date: 'Checked Dec 4, 2026',
    image: '/images/wards-lake-winter.webp',
    imageAlt: "Ward's Lake in Shillong during winter",
    imageCredit: "Photo: P.Varun Teja via Wikimedia Commons (CC BY-SA 4.0)",
  },
  {
    status: 'Coming Dec 7',
    title: 'Winter Sohra, Dawki and Nongriat Timing Math',
    desc: 'Why a 4:30 PM winter sunset breaks Google Maps itineraries, plus Dawki boat and commission cautions.',
    href: '',
    date: 'Daylight math only until walked',
    image: '',
    imageAlt: '',
    imageCredit: '',
  },
  {
    status: 'Coming Dec 8',
    title: 'Shillong Sunday Open Audit',
    desc: 'Places actually open on Sunday in Laitumkhrah and Police Bazar, plus verified attraction closed days.',
    href: '',
    date: 'From the Dec 6 Sunday walk',
    image: '',
    imageAlt: '',
    imageCredit: '',
  },
  {
    status: 'Coming Dec 8',
    title: 'Police Bazar Scams and Shared-Cab Corners',
    desc: 'Touts, commission traps, the 2-wheeler ban alternatives, and real shared yellow-black taxi norms.',
    href: '',
    date: 'From the Dec 5 walk',
    image: '',
    imageAlt: '',
    imageCredit: '',
  },
  {
    status: 'Coming Dec 9',
    title: 'Cash and Zero-Network Realities',
    desc: 'Working ATMs, small-note rules, and where signal drops in the Nongriat valley, Mawryngkhang, and Dawki.',
    href: '',
    date: 'From the Dec 5 and 6 walks',
    image: '',
    imageAlt: '',
    imageCredit: '',
  },
  {
    status: 'Coming next',
    title: 'Cab-Share Board',
    desc: 'Free traveller-to-traveller cab-split board, moderated by x3npai. Social handles only, no phone numbers, no driver spam.',
    href: '',
    date: 'Free, moderated, no advance payments',
    image: '',
    imageAlt: '',
    imageCredit: '',
  },
];

const faqs = [
  {
    q: 'Why is a Shillong guide on a domain called Cloudpeak?',
    a: 'Cloudpeak started as an unfinished apparel test. Rather than letting the domain sit unused, I repurposed it to host straight, field-checked Shillong notes. The old shop remains archived only in the footer.',
  },
  {
    q: 'Do you book cabs, recommend drivers, or sell tours?',
    a: 'No. I do not own cabs, represent drivers, take hotel commissions, or run a shop network. Not having a cab fleet to protect is the only reason I can write honestly about touts and shared local taxis.',
  },
  {
    q: 'How can I trust anonymous notes from x3npai?',
    a: 'Do not trust a handle blindly. Check the Last checked date on each guide, inspect the real Shillong gate and street photos as I add them this weekend, and avoid anything marked unverified until checked.',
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

      <MarqueeStrip />

      {/* Today Survival Strip */}
      <section className="bg-sohraTint border-b border-stoneBorder py-5 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-sohraAmber mb-1">
              Today, Friday Dec 4, 2026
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

      {/* Land Section: static photo, no 3D model */}
      <section className="py-14 sm:py-20 bg-cloudPaper">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-umngotTeal mb-3">01, The land</p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-pineInk leading-tight">
                The hills, as they are.
              </h2>
              <p className="text-base sm:text-lg text-pineMuted leading-relaxed mt-3">
                Clear winter water on the Umngot River in Dawki. Dawki river valley, Sohra plateau,
                Laitlum ridge, three places this hub covers, photographed, not rendered.
              </p>
            </div>
            <p className="hidden md:block font-display text-7xl font-bold text-stoneBorder select-none" aria-hidden="true">
              01
            </p>
          </div>
          <figure className="rounded-xl overflow-hidden border border-stoneBorder">
            <img
              src="/images/dawki-umngot-hero.webp"
              alt="Clear winter water on the Umngot River in Dawki, Meghalaya"
              className="w-full h-[420px] md:h-[520px] object-cover"
            />
            <figcaption className="bg-mistSurface px-4 py-3 text-sm text-pineMuted">
              Umngot River, Dawki. Photo: ANKAN via Wikimedia Commons (CC BY-SA 4.0). The river runs
              clearest November to February, best light 10:30 AM to 1:30 PM.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* The Notes Grid */}
      <section id="the-notes" className="py-14 sm:py-20 bg-mistSurface border-y border-stoneBorder">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between gap-6 mb-8 sm:mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-umngotTeal mb-3">02, The notes</p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-pineInk leading-tight">
                The Notes
              </h2>
              <p className="text-base sm:text-lg text-pineMuted leading-relaxed mt-3">
                Every local timing, fare, and open spot marked Verified was checked on foot with a phone
                camera. Anything not personally checked is marked unverified, not guessed.
              </p>
            </div>
            <p className="hidden md:block font-display text-7xl font-bold text-stoneBorder select-none" aria-hidden="true">
              06
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {guides.map((guide, i) => {
              const isLive = Boolean(guide.href);
              return (
                <article
                  key={guide.title}
                  className={`rounded-lg border flex flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg ${
                    isLive
                      ? 'bg-cloudPaper border-umngotTeal shadow-sm'
                      : 'bg-cloudPaper border-stoneBorder'
                  }`}
                >
                  {guide.image && (
                    <figure className="border-b border-stoneBorder bg-mistSurface">
                      <div className="aspect-[16/9] w-full">
                        <img
                          src={guide.image}
                          alt={guide.imageAlt}
                          width={640}
                          height={360}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {guide.imageCredit && (
                        <figcaption className="px-4 py-1.5 text-[11px] text-pineMuted bg-mistSurface">
                          {guide.imageCredit}
                        </figcaption>
                      )}
                    </figure>
                  )}

                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span
                        className={`text-xs font-bold px-2.5 py-1 rounded ${
                          isLive
                            ? 'bg-umngotTint text-umngotTealDark'
                            : 'bg-mistSurface border border-stoneBorder text-pineMuted'
                        }`}
                      >
                        {guide.status}
                      </span>
                      <span className="text-xs font-semibold text-sohraAmber">
                        {guide.date}
                      </span>
                    </div>

                    <p className="font-display text-sm font-bold text-stoneBorder mb-1" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </p>
                    <h3 className="text-xl font-bold text-pineInk leading-snug mb-2.5">
                      {guide.title}
                    </h3>

                    <p className="text-base text-pineMuted leading-relaxed flex-grow">
                      {guide.desc}
                    </p>

                    <div className="mt-6 pt-4 border-t border-stoneBorder">
                      {guide.href ? (
                        <Link
                          href={guide.href}
                          className="block w-full bg-umngotTeal text-white font-semibold text-base px-5 py-3 rounded-md hover:bg-umngotTealDark transition-colors text-center"
                        >
                          Read the note
                        </Link>
                      ) : (
                        <span className="block w-full bg-mistSurface border border-stoneBorder text-pineMuted font-semibold text-base px-5 py-3 rounded-md text-center">
                          Coming soon
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Trust This */}
      <section className="py-14 sm:py-20 bg-cloudPaper">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-umngotTeal mb-3">03, Proof</p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-pineInk leading-tight">
                Why trust this
              </h2>
              <p className="text-base sm:text-lg text-pineMuted mt-3">
                Proof matters more than a brand name. Here are the ground rules for every page on cloudpeak.in.
              </p>
            </div>
            <p className="hidden md:block font-display text-7xl font-bold text-stoneBorder select-none" aria-hidden="true">
              00
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-mistSurface border border-stoneBorder rounded-lg p-6 hover:-translate-y-1 hover:shadow-lg transition-transform duration-300">
              <h3 className="text-base font-bold text-umngotTealDark mb-2">
                Zero commission
              </h3>
              <p className="text-base text-pineMuted leading-relaxed">
                I do not own cabs, represent drivers, take hotel commissions, or run a shop network. No affiliate links or paid products live right now.
              </p>
            </div>

            <div className="bg-mistSurface border border-stoneBorder rounded-lg p-6 hover:-translate-y-1 hover:shadow-lg transition-transform duration-300">
              <h3 className="text-base font-bold text-umngotTealDark mb-2">
                Verified, or marked
              </h3>
              <p className="text-base text-pineMuted leading-relaxed">
                Every guide carries a Last checked date. What I have not checked on foot is labelled unverified, and I fix it in the corrections log when I do.
              </p>
            </div>

            <div className="bg-mistSurface border border-stoneBorder rounded-lg p-6 hover:-translate-y-1 hover:shadow-lg transition-transform duration-300">
              <h3 className="text-base font-bold text-umngotTealDark mb-2">
                Cloudpeak, explained
              </h3>
              <p className="text-base text-pineMuted leading-relaxed">
                Cloudpeak started as an unfinished apparel test. Now it hosts straight Shillong local notes. The old shop is still linked in the footer, not the main menu.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Plain Honest FAQ */}
      <section className="py-14 sm:py-20 bg-mistSurface border-t border-stoneBorder">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-umngotTeal mb-3">04, Questions</p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-pineInk mb-8">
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
          </p>
        </div>
      </section>
    </div>
  );
}
