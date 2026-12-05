import Link from 'next/link';
import { Metadata } from 'next';
import dynamic from 'next/dynamic';
import HeroShowcase from '../components/HeroShowcase';
import Destinations from '../components/Destinations';
import Practical from '../components/Practical';
import FieldLog from '../components/FieldLog';
import LiveNote from '../components/LiveNote';
import RouteLine from '../components/RouteLine';
import SunsetWidget from '../components/SunsetWidget';
import NotesRoadmap from '../components/NotesRoadmap';
import FaqSection from '../components/FaqSection';

// The Atlas is interactive and below the fold, so it loads lazily.
const FieldAtlas = dynamic(() => import('../components/FieldAtlas'), {
  loading: () => <p className="text-base text-pineMuted">Loading the atlas...</p>,
});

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
        width: 800,
        height: 600,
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

      <Destinations />

      <Practical />

      <FieldLog />

      <LiveNote />

      {/* The land: static photo, no 3D model */}
      <section id="land" className="py-16 sm:py-24 bg-mistSurface border-y border-stoneBorder contour-bg">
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

      {/* The Meghalaya Field Atlas */}
      <section id="atlas" className="py-16 sm:py-24 bg-mistSurface border-y border-stoneBorder scroll-mt-20">
        <div className="max-w-wide mx-auto px-4 sm:px-6">
          <p className="eyebrow text-umngotTeal mb-3">The Meghalaya Field Atlas</p>
          <h2 className="h-section text-pineInk max-w-3xl">
            One map, five places, no guessing.
          </h2>
          <p className="text-base sm:text-lg text-pineMuted leading-relaxed mt-4 max-w-measure">
            An illustrated overview of the five destinations. Select a place to see what is known
            about it, what is still pending, and which guide covers it.
          </p>
          <div className="mt-10">
            <FieldAtlas />
          </div>
        </div>
      </section>

      <NotesRoadmap />

      {/* Method and proof */}
      <section id="method" className="py-16 sm:py-24 bg-cloudPaper">
        <div className="max-w-wide mx-auto px-4 sm:px-6">
          <p className="eyebrow text-umngotTeal mb-3">About and editorial trust</p>
          <h2 className="h-section text-pineInk max-w-3xl">
            Private author. Public evidence.
          </h2>
          <p className="text-base sm:text-lg text-pineMuted leading-relaxed mt-4 max-w-measure">
            Cloudpeak is published from Shillong by x3npai. Judge these notes by the sources,
            check dates, what was inspected and what is still uncertain, not by a brand name.
          </p>
          <Link
            href="/editorial-policy"
            className="inline-flex items-center gap-1.5 text-base font-bold text-umngotTeal hover:text-umngotTealDark mt-4"
          >
            Read the editorial policy
            <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
              <path d="M1 5h11M9 1l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>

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

      <FaqSection />
    </div>
  );
}
