import Link from 'next/link';
import { Metadata } from 'next';
import dynamic from 'next/dynamic';
import HeroShowcase from '../components/HeroShowcase';
import Discover from '../components/Discover';
import FindYourKind from '../components/FindYourKind';
import Practical from '../components/Practical';
import LocalStories from '../components/LocalStories';
import FieldLog from '../components/FieldLog';
import LiveNote from '../components/LiveNote';
import RouteLine from '../components/RouteLine';
import SunsetWidget from '../components/SunsetWidget';
import StoryChapters from '../components/StoryChapters';
import NotesRoadmap from '../components/NotesRoadmap';
import FaqSection from '../components/FaqSection';
import ClosingJourney from '../components/ClosingJourney';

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
        url: 'https://cloudpeak.in/media/hero/laitlum-canyon-hero.webp',
        width: 2400,
        height: 1350,
        alt: 'Laitlum Canyon, Meghalaya, dry grass hilltop with a viewpoint path above a hazy valley',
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
    images: ['https://cloudpeak.in/media/hero/laitlum-canyon-hero.webp'],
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
        logo: 'https://cloudpeak.in/media/hero/laitlum-canyon-hero.webp',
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
      <section id="field-status" className="relative bg-sohraTint border-b border-stoneBorder py-5 px-4 sm:px-6 overflow-hidden">
        <svg aria-hidden="true" className="hidden xl:block absolute top-0 left-[calc(max(0px,(100vw-1600px)/2)+446px)] w-[90px] h-full pointer-events-none" viewBox="0 0 90 100" preserveAspectRatio="none" fill="none">
          <path data-thread d="M14 0 C 30 34, 58 66, 76 104" stroke="#0F6B5C" strokeOpacity="0.55" strokeWidth="1.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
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

      <Discover />

      <FindYourKind />

      <StoryChapters />

      <LocalStories />

      <Practical />

      {/* Plan your trip: photographic route journey, then the sunset panel */}
      <section id="plan" className="py-20 sm:py-32 bg-cloudPaper">
        <div className="max-w-[1600px] mx-auto px-5 sm:px-8">
          <p className="eyebrow text-umngotTeal mb-3">Plan your trip</p>
          <h2 data-reveal="rise" className="font-display font-semibold leading-[1.02] text-pineInk text-[clamp(2.6rem,6vw,5.5rem)] max-w-4xl">
            One road down the hills, <span className="italic font-medium">four elevations.</span>
          </h2>
          <p className="text-base sm:text-lg text-pineMuted leading-relaxed mt-4 max-w-measure">
            The route is the plan. Each stop changes what you carry, when you leave, and how you
            get back.
          </p>
          <div className="mt-10">
            <RouteLine />
          </div>
          <div className="mt-12">
            <SunsetWidget />
          </div>
        </div>
      </section>

      <FieldLog />

      <LiveNote />

      {/* The Meghalaya Field Atlas */}
      <section id="atlas" className="py-20 sm:py-32 bg-mistSurface scroll-mt-20">
        <div className="max-w-[1600px] mx-auto px-5 sm:px-8">
          <p className="eyebrow text-umngotTeal mb-3">The Meghalaya Field Atlas</p>
          <h2 data-reveal="rise" className="font-display font-semibold leading-[1.02] text-pineInk text-[clamp(2.6rem,6vw,5.5rem)] max-w-4xl">
            One map, five places, <span className="italic font-medium">no guessing.</span>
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

      {/* Method and proof, dark forest editorial trust section */}
      <section id="method" className="relative py-20 sm:py-32 bg-deepForest text-cloudPaper overflow-hidden">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#F2EFE9] to-transparent pointer-events-none" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#F2EFE9] to-transparent pointer-events-none" />
        <div className="max-w-[1600px] mx-auto px-5 sm:px-8">
          <p className="eyebrow text-cloudPaper/60 mb-3">About and editorial trust</p>
          <img src="/images/logo-mark-white.png" alt="" aria-hidden="true" className="w-24 h-auto mb-8" loading="lazy" />
          <h2 data-reveal="rise" className="font-display font-semibold leading-[1.02] text-[clamp(2.6rem,6vw,5.5rem)] max-w-4xl">
            Private author. <span className="italic font-medium">Public evidence.</span>
          </h2>
          <p className="text-base sm:text-lg text-cloudPaper/80 leading-relaxed mt-4 max-w-measure">
            Cloudpeak is published from Shillong by x3npai. Judge these notes by the sources,
            check dates, what was inspected and what is still uncertain, not by a brand name.
          </p>
          <Link
            href="/editorial-policy"
            className="inline-flex items-center gap-1.5 text-base font-bold text-cloudPaper hover:text-white underline underline-offset-4 decoration-cloudPaper/40 mt-4"
          >
            Read the editorial policy
            <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
              <path d="M1 5h11M9 1l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="border-t border-cloudPaper/20 pt-6">
              <h3 className="text-base font-bold mb-2">
                How a place gets checked
              </h3>
              <p className="text-base text-cloudPaper/75 leading-relaxed">
                Official listings first, then a walk with a phone camera. Verified means I saw it.
                Observed means a listed source says it. Unverified means neither yet, and it is
                labelled that way.
              </p>
            </div>

            <div className="border-t border-cloudPaper/20 pt-6">
              <h3 className="text-base font-bold mb-2">
                Independent recommendations
              </h3>
              <p className="text-base text-cloudPaper/75 leading-relaxed">
                I do not own cabs, represent drivers, take hotel commissions, or run a shop
                network. No affiliate links or paid products live right now. When they arrive,
                they will be labelled as paid, and a guide stays useful with the links removed.
              </p>
            </div>

            <div className="border-t border-cloudPaper/20 pt-6">
              <h3 className="text-base font-bold mb-2">
                Corrections, in public
              </h3>
              <p className="text-base text-cloudPaper/75 leading-relaxed">
                Every live note carries a corrections log. If a timing or fare is wrong, email{' '}
                <a
                  href="mailto:cloudpeakindia@gmail.com"
                  className="font-semibold text-cloudPaper underline underline-offset-2 hover:text-white"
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

      <ClosingJourney />
    </div>
  );
}
