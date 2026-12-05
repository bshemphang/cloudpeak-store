'use client';

import Link from 'next/link';

export default function HeroShowcase() {
  return (
    <section className="relative bg-deepForest text-cloudPaper overflow-hidden flex flex-col justify-end min-h-[clamp(640px,90svh,980px)]">
      {/* Photographic hero: Laitlum Canyon, Medhi jyoti, CC BY 4.0.
          The photo is dry-season Laitlum with a large sky band, so the frame
          is anchored low to keep the ridge, the viewpoint path, and the
          valley in view. The slow Ken Burns drift runs on desktop only. */}
      <div className="absolute inset-0">
        <picture>
          <source media="(min-width: 768px)" srcSet="/media/hero/laitlum-canyon-hero.webp" />
          <img
            src="/media/hero/laitlum-canyon-hero-mobile.webp"
            alt="Dry grass hilltop at Laitlum Canyon with a fenced viewpoint path descending toward a hazy valley"
            className="hero-kenburns w-full h-full object-cover"
            style={{ objectPosition: 'center 62%' }}
            fetchPriority="high"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-t from-deepForest via-deepForest/20 to-transparent" />
      </div>

      {/* Content, anchored to the lower third, with negative space above */}
      <div className="relative max-w-wide mx-auto w-full px-4 sm:px-6 pt-40 pb-10 sm:pb-14">
        <p className="animate-fade-up eyebrow text-cloudPaper/70">
          Independent Meghalaya Travel Notes
        </p>

        <h1
          className="animate-fade-up h-display max-w-4xl mt-8 uppercase"
          style={{ animationDelay: '0.1s' }}
        >
          Meghalaya,
          <br />
          without the guesswork.
        </h1>

        <p
          className="animate-fade-up text-base sm:text-xl text-cloudPaper/85 leading-relaxed max-w-2xl mt-6"
          style={{ animationDelay: '0.2s' }}
        >
          Local notes from Shillong. Practical guides for the roads, trails and realities
          beyond the postcard.
        </p>

        <p
          className="animate-fade-up font-mono text-[12px] tracking-wide text-cloudPaper/70 mt-5"
          style={{ animationDelay: '0.25s' }}
        >
          Published from Shillong by x3npai.
        </p>

        <div
          className="animate-fade-up flex flex-col sm:flex-row gap-3 mt-8"
          style={{ animationDelay: '0.3s' }}
        >
          <Link
            href="#chapters"
            className="inline-flex items-center justify-center bg-umngotTeal text-white text-base font-semibold px-7 py-4 rounded-full hover:bg-umngotTealDark transition-colors"
          >
            Explore Meghalaya.
          </Link>
          <a
            href="#field-log"
            className="inline-flex items-center justify-center border border-cloudPaper/50 text-cloudPaper text-base font-semibold px-7 py-4 rounded-full hover:bg-cloudPaper/10 transition-colors"
          >
            Latest field notes.
          </a>
        </div>

        <p
          className="animate-fade-up font-mono text-[11px] tracking-[0.18em] uppercase text-cloudPaper/60 mt-10"
          style={{ animationDelay: '0.4s' }}
        >
          Local perspective. Clear evidence. Honest uncertainty.
        </p>
      </div>

      <div className="relative max-w-wide mx-auto w-full px-4 sm:px-6 pb-5 flex items-end justify-between gap-4">
        <p className="text-[11px] text-cloudPaper/50">
          Photo: Medhi jyoti via Wikimedia Commons (CC BY 4.0). Full credits on the image credits page.
        </p>
        <a href="#field-status" className="hidden sm:flex flex-col items-center gap-2 text-cloudPaper/70 hover:text-cloudPaper transition-colors" aria-label="Scroll to explore">
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase">Scroll</span>
          <span className="block w-px h-10 bg-cloudPaper/50 scroll-cue-line" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
