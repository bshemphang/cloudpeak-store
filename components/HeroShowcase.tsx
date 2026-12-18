'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { gsap, prefersReducedMotion, EASE } from '../lib/motion';

// Opening landscape. The river thread starts at the primary button and
// leaves the frame downward; the journey section picks it up.
export default function HeroShowcase() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !rootRef.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: EASE.expo } });
      tl.from('[data-hero-photo]', { scale: 1.14, duration: 2.4 }, 0)
        .from('[data-hero-line]', { yPercent: 115, duration: 1.15, stagger: 0.12 }, 0.25)
        .from('[data-hero-fade]', { y: 24, opacity: 0, duration: 0.9, stagger: 0.09 }, 0.7)
        .add(() => {
          const path = rootRef.current?.querySelector<SVGPathElement>('[data-hero-thread]');
          if (path) {
            const len = path.getTotalLength();
            path.style.strokeDasharray = String(len);
            gsap.fromTo(path, { strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut' });
          }
        }, 1.0);

      gsap.to('[data-hero-photo]', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
      gsap.to('[data-hero-content]', {
        yPercent: -8,
        opacity: 0.25,
        ease: 'none',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative bg-deepForest text-cloudPaper overflow-hidden flex flex-col justify-end min-h-[100svh]"
    >
      <div className="absolute inset-0 overflow-hidden">
        <picture>
          <source media="(min-width: 768px)" srcSet="/media/hero/laitlum-canyon-hero.webp" />
          <img
            data-hero-photo
            src="/media/hero/laitlum-canyon-hero-mobile.webp"
            alt="Dry grass hilltop at Laitlum Canyon with a fenced viewpoint path descending toward a hazy valley"
            className="w-full h-[112%] object-cover will-change-transform"
            style={{ objectPosition: 'center 62%' }}
            fetchPriority="high"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-t from-deepForest via-deepForest/45 to-deepForest/25" />
      </div>

      <div data-hero-content className="relative max-w-[1600px] mx-auto w-full px-5 sm:px-8 pt-36 pb-6">
        <p data-hero-fade className="eyebrow text-cloudPaper">
          Independent Meghalaya travel notes · Shillong
        </p>

        <h1 className="font-display font-semibold uppercase leading-[0.98] tracking-[-0.01em] mt-7 text-[clamp(3rem,9.5vw,9rem)]">
          <span className="block overflow-hidden pb-1">
            <span data-hero-line className="block">Meghalaya,</span>
          </span>
          <span className="block overflow-hidden pb-1">
            <span data-hero-line className="block">without the</span>
          </span>
          <span className="block overflow-hidden pb-2">
            <span data-hero-line className="block italic font-medium">guesswork.</span>
          </span>
        </h1>

        <div className="mt-8 flex flex-col lg:flex-row lg:items-end gap-8 lg:gap-16">
          <p data-hero-fade className="text-base sm:text-xl text-cloudPaper leading-relaxed max-w-xl">
            Local notes from Shillong. Practical guides for the roads, trails and realities
            beyond the postcard.
          </p>
          <p data-hero-fade className="font-mono text-[12px] tracking-wide text-cloudPaper bg-deepForest/55 rounded-lg px-3 py-2">
            Published from Shillong by x3npai.
            <span className="block mt-1">Local perspective. Clear evidence. Honest uncertainty.</span>
          </p>
        </div>

        <div data-hero-fade className="relative flex flex-col sm:flex-row gap-3 mt-10">
          <Link
            href="#discover"
            className="inline-flex items-center justify-center bg-umngotTeal text-white text-base font-semibold px-8 py-4 rounded-full hover:bg-umngotTealDark transition-colors"
          >
            Explore Meghalaya
          </Link>
          <a
            href="#field-log"
            className="inline-flex items-center justify-center border border-cloudPaper/70 bg-deepForest/55 text-cloudPaper text-base font-semibold px-8 py-4 rounded-full hover:bg-deepForest/75 transition-colors"
          >
            Latest field notes
          </a>
          {/* First stroke of the river thread, leaving the primary button */}
          <svg
            aria-hidden="true"
            className="hidden lg:block absolute left-[104px] top-full mt-1 w-[360px] h-[190px] overflow-visible pointer-events-none"
            viewBox="0 0 360 190"
            fill="none"
          >
            <path
              data-hero-thread
              d="M0 0 C 40 44, 110 74, 185 104 C 245 126, 305 152, 358 188"
              stroke="#7FD1BE"
              strokeOpacity="0.85"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
            <circle cx="0" cy="0" r="3" fill="#7FD1BE" fillOpacity="0.9" />
          </svg>
        </div>
      </div>

      <div className="relative max-w-[1600px] mx-auto w-full px-5 sm:px-8 pb-6 flex items-end justify-between gap-4">
        <p className="text-[11px] text-cloudPaper/90 max-w-md">
          Laitlum Canyon, dry season. Photo: Medhi jyoti via Wikimedia Commons (CC BY 4.0).
          Full credits on the image credits page.
        </p>
        <p className="hidden md:block font-mono text-[11px] tracking-[0.18em] uppercase text-cloudPaper/90">
          25.5788° N · 91.8933° E
        </p>
        <a
          href="#field-status"
          className="hidden sm:flex flex-col items-center gap-2 text-cloudPaper/70 hover:text-cloudPaper transition-colors"
          aria-label="Scroll to explore"
        >
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase">Scroll</span>
          <span className="block w-px h-10 bg-cloudPaper/50 scroll-cue-line" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
