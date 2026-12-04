import Link from 'next/link';
import MountainRidgeDivider from '../components/MountainRidgeDivider';
import ScrollReveal from '../components/ScrollReveal';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cloudpeak Shillong | Anti-Scam and DIY Local Notes',
  description: 'Straight, street-checked notes for DIY travellers visiting Shillong and Meghalaya, by x3npai, a local in Shillong. Sunday closures, real cab prices, cash and network reality, Dawki and Sohra timing.',
  keywords: ['Shillong travel guide', 'Meghalaya travel', 'Winter Tales Shillong', 'Dawki', 'Sohra', 'Mawlynnong', 'Shillong Sunday open', 'cloudpeak'],
  alternates: {
    canonical: 'https://cloudpeak.in',
  },
  openGraph: {
    title: 'Cloudpeak Shillong | Anti-Scam and DIY Local Notes',
    description: 'Straight, street-checked notes for DIY travellers visiting Shillong and Meghalaya, by x3npai, a local in Shillong.',
    url: 'https://cloudpeak.in',
    siteName: 'Cloudpeak',
    images: [
      {
        url: 'https://cloudpeak.in/images/square-image.png',
        width: 1200,
        height: 630,
        alt: 'Cloudpeak Shillong',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cloudpeak Shillong | Anti-Scam and DIY Local Notes',
    description: 'Straight, street-checked notes for DIY travellers visiting Shillong and Meghalaya, by x3npai, a local in Shillong.',
    images: ['https://cloudpeak.in/images/square-image.png'],
  },
};

const guides = [
  {
    status: 'Live',
    title: 'December Events Notes',
    desc: 'Dec 12 Polo and LARITI, and Dec 17 to 19 Winter Tales at Ward\'s Lake. Walk, exit, and night return reality.',
    href: '/shillong-december-events-notes',
    date: 'Checked Dec 4, 2026',
  },
  {
    status: 'Coming Dec 7',
    title: 'Winter Sohra, Dawki and Nongriat Timing Math',
    desc: 'Why a 4:30 PM winter sunset breaks Google Maps itineraries, plus Dawki boat and commission cautions.',
    href: '',
    date: 'Daylight math only until walked',
  },
  {
    status: 'Coming Dec 8',
    title: 'Shillong Sunday Open Audit',
    desc: 'Places actually open on Sunday in Laitumkhrah and Police Bazar, plus verified attraction closed days.',
    href: '',
    date: 'From the Dec 6 Sunday walk',
  },
  {
    status: 'Coming Dec 8',
    title: 'Police Bazar Scams and Shared-Cab Corners',
    desc: 'Touts, commission traps, the 2-wheeler ban alternatives, and real shared yellow-black taxi norms.',
    href: '',
    date: 'From the Dec 5 walk',
  },
  {
    status: 'Coming Dec 9',
    title: 'Cash and Zero-Network Realities',
    desc: 'Working ATMs, small-note rules, and where signal drops in the Nongriat valley, Mawryngkhang, and Dawki.',
    href: '',
    date: 'From the Dec 5 and 6 walks',
  },
  {
    status: 'Coming next',
    title: 'Cab-Share Board',
    desc: 'Free traveller-to-traveller cab-split board, moderated by x3npai. Social handles only, no phone numbers, no driver spam.',
    href: '',
    date: 'Free, moderated, no advance payments',
  },
];

export default function Home() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://cloudpeak.in/#organization",
        "name": "Cloudpeak",
        "url": "https://cloudpeak.in",
        "logo": "https://cloudpeak.in/images/square-image.png",
        "email": "cloudpeakindia@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Shillong",
          "addressRegion": "Meghalaya",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://cloudpeak.in/#website",
        "url": "https://cloudpeak.in",
        "name": "Cloudpeak Shillong",
        "publisher": {
          "@id": "https://cloudpeak.in/#organization"
        }
      }
    ]
  };

  return (
    <div className="bg-storeWhite min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />

      <section className="relative w-full bg-midnightNavy py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-midnightNavy/70 via-midnightNavy/30 to-midnightNavy" />
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-4">
          <p className="text-summitGold tracking-[0.3em] uppercase text-xs md:text-sm font-bold mb-4">
            By x3npai, Shillong resident
          </p>
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl text-storeWhite leading-none tracking-wide">
            Cloudpeak Shillong
          </h1>
          <p className="font-display text-2xl md:text-4xl text-summitGold uppercase tracking-widest mt-4">
            Anti-Scam and DIY Local Notes
          </p>
          <p className="text-storeWhite/80 mt-6 font-medium tracking-widest uppercase text-xs md:text-sm mb-10 max-w-xl mx-auto">
            Straight, street-checked notes for DIY travellers visiting Shillong and Meghalaya, without tour-agency spin.
          </p>
          <Link
            href="/shillong-december-events-notes"
            className="bg-summitGold text-midnightNavy px-8 md:px-10 py-3 md:py-4 text-xs font-black uppercase tracking-widest hover:bg-summitGoldLight transition-colors shadow-xl"
          >
            Read the December Events Note
          </Link>
        </div>
      </section>

      <MountainRidgeDivider />

      <section className="bg-summitGold/10 border-y border-summitGold/30 py-6 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-summitGoldDark mb-2">Today, Friday Dec 4, 2026</p>
          <p className="text-sm md:text-base text-midnightNavy/80 font-medium leading-relaxed">
            Winter Tales starts Dec 17 at Ward&apos;s Lake. Dawki river is clearest Nov to Feb. Winter sunset is about 4:30 PM. Carry cash in Rs 50, Rs 100, and Rs 200 notes.
          </p>
        </div>
      </section>

      <ScrollReveal>
        <section className="py-16 md:py-24 bg-storeWhite">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="font-display text-4xl md:text-6xl text-midnightNavy uppercase tracking-widest mb-4">The Notes</h2>
              <p className="text-sm text-midnightNavy/60 font-medium max-w-2xl mx-auto leading-relaxed">
                Every local timing, fare, and open spot marked Verified was checked on foot with a phone camera. Anything not personally checked is marked unverified, not guessed.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {guides.map((guide) => (
                <div key={guide.title} className="bg-cardGray p-6 md:p-8 border border-borderGray flex flex-col">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-summitGoldDark mb-3">{guide.status}</p>
                  <h3 className="font-display text-2xl text-midnightNavy uppercase tracking-wide leading-snug mb-3">{guide.title}</h3>
                  <p className="text-sm text-midnightNavy/70 font-medium leading-relaxed flex-grow">{guide.desc}</p>
                  <p className="text-[11px] text-midnightNavy/50 font-bold uppercase tracking-wider mt-6">{guide.date}</p>
                  {guide.href ? (
                    <Link
                      href={guide.href}
                      className="inline-block mt-4 border-2 border-midnightNavy text-midnightNavy font-bold uppercase tracking-widest text-xs px-6 py-3 hover:bg-midnightNavy hover:text-summitGold transition-colors text-center"
                    >
                      Read the note
                    </Link>
                  ) : (
                    <span className="inline-block mt-4 border-2 border-borderGray text-midnightNavy/40 font-bold uppercase tracking-widest text-xs px-6 py-3 text-center">
                      Coming soon
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      <MountainRidgeDivider flip />

      <ScrollReveal>
        <section className="py-16 md:py-24 bg-midnightNavy">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-4xl md:text-6xl text-summitGold uppercase tracking-widest mb-8">Why trust this</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
              <div>
                <h3 className="font-bold text-summitGold uppercase tracking-widest text-xs mb-3">Zero commission</h3>
                <p className="text-sm text-storeWhite/70 font-medium leading-relaxed">I do not own cabs, represent drivers, take hotel commissions, or run a shop network. No affiliate links or paid products live right now.</p>
              </div>
              <div>
                <h3 className="font-bold text-summitGold uppercase tracking-widest text-xs mb-3">Verified, or marked</h3>
                <p className="text-sm text-storeWhite/70 font-medium leading-relaxed">Every guide carries a Last checked date. What I have not checked on foot is labelled unverified, and I fix it in the corrections log when I do.</p>
              </div>
              <div>
                <h3 className="font-bold text-summitGold uppercase tracking-widest text-xs mb-3">Cloudpeak, explained</h3>
                <p className="text-sm text-storeWhite/70 font-medium leading-relaxed">Cloudpeak started as an unfinished apparel test. Now it hosts straight Shillong local notes. The old shop is still linked in the footer, not the main menu.</p>
              </div>
            </div>
            <p className="text-storeWhite/50 text-sm font-medium mt-12">
              Questions or corrections: cloudpeakindia@gmail.com
            </p>
          </div>
        </section>
      </ScrollReveal>

    </div>
  );
}
