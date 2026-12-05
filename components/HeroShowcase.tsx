'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import SoundToggle from './SoundToggle';

export default function HeroShowcase() {
  const [wide, setWide] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const mqWide = window.matchMedia('(min-width: 768px)');
    const updateWide = () => setWide(mqWide.matches);
    updateWide();
    mqWide.addEventListener('change', updateWide);
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => {
      mqWide.removeEventListener('change', updateWide);
      mq.removeEventListener('change', onChange);
    };
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (!reduced) {
      v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    } else {
      v.pause();
      setPlaying(false);
    }
  }, [wide, reduced]);

  const toggleFilm = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().then(() => setPlaying(true)).catch(() => undefined);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <section className="relative bg-deepForest text-cloudPaper overflow-hidden flex flex-col justify-end min-h-[clamp(640px,88svh,900px)]">
      {/* Background film or photo, bottom gradient only so the photo breathes */}
      <div className="absolute inset-0">
        {wide ? (
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            src="/videos/dawki-river-hero.mp4"
            poster="/images/dawki-umngot-hero.webp"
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
            fetchPriority="high"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-deepForest via-deepForest/25 to-transparent" />
      </div>

      {/* Content, anchored to the lower third */}
      <div className="relative max-w-wide mx-auto w-full px-4 sm:px-6 pt-40 pb-10 sm:pb-14">
        <p className="animate-fade-up eyebrow text-cloudPaper/70">
          By x3npai · Shillong resident · Updated Dec 4, 2026
        </p>

        <h1
          className="animate-fade-up h-display max-w-4xl mt-8"
          style={{ animationDelay: '0.1s' }}
        >
          Shillong,
          <br />
          checked <span className="italic">on foot.</span>
        </h1>

        <p
          className="animate-fade-up text-base sm:text-xl text-cloudPaper/85 leading-relaxed max-w-2xl mt-6"
          style={{ animationDelay: '0.2s' }}
        >
          Street-checked notes for DIY travellers: Sunday closures, shared-cab norms, cash rules,
          and event-night transport. No tour-agency spin, no commissions, nothing guessed.
        </p>

        <div
          className="animate-fade-up flex flex-col sm:flex-row gap-3 mt-8"
          style={{ animationDelay: '0.3s' }}
        >
          <Link
            href="/shillong-december-events-notes"
            className="inline-flex items-center justify-center bg-umngotTeal text-white text-base font-semibold px-7 py-4 rounded-full hover:bg-umngotTealDark transition-colors"
          >
            Read the December Events Note
          </Link>
          <a
            href="#the-notes"
            className="inline-flex items-center justify-center border border-cloudPaper/50 text-cloudPaper text-base font-semibold px-7 py-4 rounded-full hover:bg-cloudPaper/10 transition-colors"
          >
            See all live notes
          </a>
        </div>

        {/* One controls row for film and sound, same instance on every width. */}
        <div className="animate-fade-up flex flex-wrap items-center gap-2 mt-6" style={{ animationDelay: '0.35s' }}>
          <SoundToggle />
          {wide && (
            <button
              type="button"
              onClick={toggleFilm}
              aria-pressed={playing}
              className="inline-flex items-center gap-2 bg-cloudPaper/10 hover:bg-cloudPaper/20 border border-cloudPaper/40 text-cloudPaper text-xs font-bold uppercase tracking-widest px-4 py-2.5 rounded-full backdrop-blur-sm transition-colors"
            >
              <span aria-hidden="true" className="inline-block w-2 h-2 rounded-full bg-current" />
              {playing ? 'Pause the film' : 'Play the film'}
            </button>
          )}
        </div>

        <dl
          className="animate-fade-up grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-6 border-t border-cloudPaper/25"
          style={{ animationDelay: '0.4s' }}
        >
          <div>
            <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-cloudPaper/60">Winter Tales</dt>
            <dd className="font-display text-2xl md:text-3xl font-semibold mt-1">Dec 17 to 19</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-cloudPaper/60">Entry</dt>
            <dd className="font-display text-2xl md:text-3xl font-semibold mt-1">Rs 300 a day</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-cloudPaper/60">Winter sunset</dt>
            <dd className="font-display text-2xl md:text-3xl font-semibold mt-1">About 4:30 PM</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-cloudPaper/60">Commissions</dt>
            <dd className="font-display text-2xl md:text-3xl font-semibold mt-1">Zero</dd>
          </div>
        </dl>
      </div>

      <div className="relative max-w-wide mx-auto w-full px-4 sm:px-6 pb-5 flex items-end justify-between gap-4">
        <p className="text-[11px] text-cloudPaper/50">
          Film: hilook production via Pexels, free licence. Photo: ANKAN via Wikimedia Commons (CC BY-SA 4.0).
        </p>
        <a href="#field-status" className="hidden sm:flex flex-col items-center gap-2 text-cloudPaper/70 hover:text-cloudPaper transition-colors" aria-label="Scroll to explore">
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase">Scroll</span>
          <span className="block w-px h-10 bg-cloudPaper/50 scroll-cue-line" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
