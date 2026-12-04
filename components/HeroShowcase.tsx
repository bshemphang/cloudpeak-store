'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import SoundToggle from './SoundToggle';

export default function HeroShowcase() {
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    const wide = window.matchMedia('(min-width: 768px)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const conn = (navigator as any).connection;
    const saveData = conn?.saveData === true;
    const slow = conn?.effectiveType === '2g' || conn?.effectiveType === 'slow-2g';
    setShowVideo(wide && !reduced && !saveData && !slow);
  }, []);

  return (
    <section className="relative bg-pineInk text-cloudPaper overflow-hidden">
      {/* Background film or photo */}
      <div className="absolute inset-0">
        {showVideo ? (
          <video
            className="w-full h-full object-cover"
            src="/videos/dawki-river-hero.mp4"
            poster="/images/dawki-umngot-hero.webp"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
        ) : (
          <img
            src="/images/dawki-umngot-hero.webp"
            alt="Clear winter water on the Umngot River in Dawki, Meghalaya"
            className="w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-pineInk/70 via-pineInk/35 to-pineInk" />
        <div className="absolute inset-0 bg-gradient-to-r from-pineInk/60 via-transparent to-transparent" />
      </div>

      {/* Giant outlined word */}
      <div
        aria-hidden="true"
        className="absolute -bottom-4 left-0 right-0 overflow-hidden pointer-events-none select-none"
      >
        <p className="text-outline font-display font-bold text-[19vw] leading-none tracking-tight whitespace-nowrap opacity-60">
          MEGHALAYA
        </p>
      </div>

      {/* Content */}
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-14 sm:pt-20 pb-28 sm:pb-36">
        <div className="flex items-start justify-between gap-4">
          <p className="animate-fade-up text-xs md:text-sm font-bold uppercase tracking-[0.25em] text-summitGoldLight">
            By x3npai, Shillong resident, updated Dec 4, 2026
          </p>
          <div className="animate-fade-up hidden sm:block" style={{ animationDelay: '0.15s' }}>
            <SoundToggle />
          </div>
        </div>

        <h1
          className="animate-fade-up font-display font-bold leading-[0.95] mt-8 text-[15vw] sm:text-7xl lg:text-8xl max-w-4xl"
          style={{ animationDelay: '0.1s' }}
        >
          Shillong,
          <br />
          checked <span className="italic text-summitGoldLight">on foot.</span>
        </h1>

        <p
          className="animate-fade-up text-base sm:text-xl text-cloudPaper/85 leading-relaxed max-w-2xl mt-6"
          style={{ animationDelay: '0.2s' }}
        >
          Straight, street-checked notes for DIY travellers visiting Shillong and Meghalaya. Sunday
          closures, real cab prices, cash and network reality, Dawki and Sohra timing. No tour-agency
          spin, no commissions, nothing guessed.
        </p>

        <div
          className="animate-fade-up flex flex-col sm:flex-row gap-3 mt-8"
          style={{ animationDelay: '0.3s' }}
        >
          <Link
            href="/shillong-december-events-notes"
            className="inline-flex items-center justify-center bg-umngotTeal text-white text-base font-semibold px-7 py-4 rounded-md hover:bg-umngotTealDark transition-colors"
          >
            Read the December Events Note
          </Link>
          <a
            href="#the-notes"
            className="inline-flex items-center justify-center border border-cloudPaper/50 text-cloudPaper text-base font-semibold px-7 py-4 rounded-md hover:bg-cloudPaper/10 transition-colors"
          >
            See all 6 notes
          </a>
        </div>

        <div className="sm:hidden mt-6">
          <SoundToggle />
        </div>

        <dl
          className="animate-fade-up grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-6 border-t border-cloudPaper/25"
          style={{ animationDelay: '0.4s' }}
        >
          <div>
            <dt className="text-xs font-bold uppercase tracking-widest text-cloudPaper/60">Winter Tales</dt>
            <dd className="font-display text-2xl md:text-3xl font-bold mt-1">Dec 17 to 19</dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-widest text-cloudPaper/60">Entry</dt>
            <dd className="font-display text-2xl md:text-3xl font-bold mt-1">Rs 300 a day</dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-widest text-cloudPaper/60">Winter sunset</dt>
            <dd className="font-display text-2xl md:text-3xl font-bold mt-1">About 4:30 PM</dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-widest text-cloudPaper/60">Commissions</dt>
            <dd className="font-display text-2xl md:text-3xl font-bold mt-1">Zero</dd>
          </div>
        </dl>
      </div>

      <p className="relative max-w-6xl mx-auto px-4 sm:px-6 pb-4 text-[11px] text-cloudPaper/50">
        Film: hilook production via Pexels, free licence. Photo: ANKAN via Wikimedia Commons (CC BY-SA 4.0).
      </p>
    </section>
  );
}
