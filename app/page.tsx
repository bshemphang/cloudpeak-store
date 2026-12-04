import Link from 'next/link';
import { Metadata } from 'next';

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

      {/* Light Editorial Split Hero (2G safe: 1 column mobile, compressed static image, zero video) */}
      <section className="border-b border-stoneBorder bg-cloudPaper">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-2 bg-umngotTint text-umngotTealDark text-xs font-bold px-3 py-1.5 rounded-full mb-4">
                <span>By x3npai, Shillong resident</span>
                <span aria-hidden="true">|</span>
                <span>Updated Dec 4, 2026</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-pineInk leading-tight mb-4">
                Cloudpeak Shillong: Anti-Scam and DIY Local Notes
              </h1>

              <p className="text-base sm:text-lg text-pineMuted leading-relaxed max-w-2xl mb-6">
                Straight, street-checked notes for DIY travellers visiting Shillong and Meghalaya, without tour-agency spin.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-6">
                <Link
                  href="/shillong-december-events-notes"
                  className="inline-flex items-center justify-center bg-umngotTeal text-white text-base font-semibold px-6 py-3.5 rounded-md hover:bg-umngotTealDark transition-colors text-center"
                >
                  Read the December Events Note
                </Link>
                <a
                  href="#the-notes"
                  className="inline-flex items-center justify-center bg-mistSurface border border-stoneBorder text-pineInk text-base font-semibold px-6 py-3.5 rounded-md hover:border-umngotTeal transition-colors text-center"
                >
                  See All 6 Planned Notes
                </a>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm font-medium text-pineMuted border-t border-stoneBorder pt-4">
                <li>0 driver or hotel commissions</li>
                <li>Static pages built for 2G</li>
                <li>Checked or marked unverified</li>
              </ul>
            </div>

            <div className="lg:col-span-5">
              <figure className="bg-mistSurface border border-stoneBorder rounded-lg overflow-hidden">
                <div className="aspect-[4/3] w-full bg-mistSurface">
                  <img
                    src="/images/dawki-umngot-hero.webp"
                    alt="Clear winter water on the Umngot River in Dawki, Meghalaya"
                    width={800}
                    height={600}
                    fetchPriority="high"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="px-3.5 py-2.5 text-xs text-pineMuted border-t border-stoneBorder">
                  Umngot River, Dawki (clearest Nov to Feb). Photo: ANKAN via Wikimedia Commons (CC BY-SA 4.0).
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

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

      {/* The Notes Grid */}
      <section id="the-notes" className="py-12 sm:py-16 bg-cloudPaper">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-8 sm:mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-pineInk mb-3">
              The Notes
            </h2>
            <p className="text-base text-pineMuted leading-relaxed">
              Every local timing, fare, and open spot marked Verified was checked on foot with a phone camera. Anything not personally checked is marked unverified, not guessed.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {guides.map((guide) => {
              const isLive = Boolean(guide.href);
              return (
                <article
                  key={guide.title}
                  className={`rounded-lg border flex flex-col overflow-hidden ${
                    isLive
                      ? 'bg-cloudPaper border-umngotTeal shadow-sm'
                      : 'bg-mistSurface border-stoneBorder'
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
                            : 'bg-cloudPaper border border-stoneBorder text-pineMuted'
                        }`}
                      >
                        {guide.status}
                      </span>
                      <span className="text-xs font-semibold text-sohraAmber">
                        {guide.date}
                      </span>
                    </div>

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
                        <span className="block w-full bg-cloudPaper border border-stoneBorder text-pineMuted font-semibold text-base px-5 py-3 rounded-md text-center">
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
      <section className="py-12 sm:py-16 bg-mistSurface border-y border-stoneBorder">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-pineInk mb-2">
              Why trust this
            </h2>
            <p className="text-base text-pineMuted">
              Proof matters more than a brand name. Here are the ground rules for every page on cloudpeak.in.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-cloudPaper border border-stoneBorder rounded-lg p-6">
              <h3 className="text-base font-bold text-umngotTealDark mb-2">
                Zero commission
              </h3>
              <p className="text-base text-pineMuted leading-relaxed">
                I do not own cabs, represent drivers, take hotel commissions, or run a shop network. No affiliate links or paid products live right now.
              </p>
            </div>

            <div className="bg-cloudPaper border border-stoneBorder rounded-lg p-6">
              <h3 className="text-base font-bold text-umngotTealDark mb-2">
                Verified, or marked
              </h3>
              <p className="text-base text-pineMuted leading-relaxed">
                Every guide carries a Last checked date. What I have not checked on foot is labelled unverified, and I fix it in the corrections log when I do.
              </p>
            </div>

            <div className="bg-cloudPaper border border-stoneBorder rounded-lg p-6">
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
      <section className="py-12 sm:py-16 bg-cloudPaper">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-pineInk mb-6">
            Quick questions
          </h2>

          <div className="space-y-4">
            {faqs.map((item) => (
              <div
                key={item.q}
                className="bg-mistSurface border border-stoneBorder rounded-lg p-5 sm:p-6"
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
