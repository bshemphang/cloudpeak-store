'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { gsap, prefersReducedMotion, drawThread } from '../lib/motion';

// Closing journey: the night photograph gives way to warm paper, the river
// thread flows down through both, and the actual Cloudpeak line logo is
// revealed where the thread lands. The logo is the signature, not a badge.
export default function ClosingJourney() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !rootRef.current) return;
    const ctx = gsap.context(() => {
      const path = rootRef.current?.querySelector<SVGPathElement>('[data-closing-thread]');
      if (path && rootRef.current) {
        drawThread(path, rootRef.current, 'top 70%', 'bottom 85%');
      }
      gsap.to('[data-closing-photo]', {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top bottom',
          end: 'center center',
          scrub: true,
        },
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className="relative overflow-hidden">
      {/* Night photograph */}
      <div className="relative h-[82svh] min-h-[540px] overflow-hidden bg-deepForest text-cloudPaper">
        <img
          data-closing-photo
          src="/media/documentary/shillong-night.webp"
          alt="Shillong at night, house lights spread across dark hills"
          loading="lazy"
          className="absolute inset-0 w-full h-[112%] object-cover will-change-transform"
          style={{ objectPosition: 'center 75%' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-deepForest/50 via-transparent to-cloudPaper" />
        <div className="relative max-w-[1600px] mx-auto px-5 sm:px-8 h-full flex flex-col justify-center">
          <p data-reveal="rise" className="eyebrow text-cloudPaper/70">
            The journey continues
          </p>
          <h2
            data-reveal="rise"
            className="font-display font-semibold leading-[1.04] mt-5 text-[clamp(2.4rem,6vw,5.5rem)] max-w-4xl"
          >
            The journey is better when you know
            <span className="italic font-medium"> what lies ahead.</span>
          </h2>
        </div>
        <p className="absolute bottom-6 left-5 sm:left-8 font-mono text-[10px] tracking-[0.14em] uppercase text-pineMuted/80">
          Shillong after dark · Photo: Prabhat114, CC BY-SA 4.0
        </p>
      </div>

      {/* Warm paper: thread lands, logo appears, story in two lines */}
      <div className="relative bg-cloudPaper text-pineInk">
        <svg
          aria-hidden="true"
          className="absolute left-1/2 -translate-x-1/2 -top-[46svh] h-[calc(46svh+210px)] w-[min(720px,90vw)] pointer-events-none"
          viewBox="0 0 720 560"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            data-closing-thread
            d="M 360 0 C 300 80, 470 130, 430 220 C 395 300, 270 340, 310 420 C 340 480, 360 520, 360 550"
            stroke="#0F6B5C"
            strokeOpacity="0.55"
            strokeWidth="1.25"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
          <circle cx="360" cy="550" r="3.5" fill="#0F6B5C" fillOpacity="0.8" />
        </svg>

        <div className="relative max-w-[1600px] mx-auto px-5 sm:px-8 pt-[230px] pb-20 sm:pb-24 flex flex-col items-center text-center">
          <p data-reveal="rise" className="text-base sm:text-lg text-pineMuted leading-relaxed mt-8 max-w-measure">
            Independent Meghalaya travel notes from Shillong, published by x3npai. Street-checked
            closures, shared-cab norms, cash rules, and honest uncertainty, so the road ahead
            holds fewer surprises.
          </p>
          <div data-reveal="rise" className="flex flex-col sm:flex-row gap-3 mt-10">
            <Link
              href="/shillong-december-events-notes"
              className="inline-flex items-center justify-center bg-umngotTeal text-white text-base font-semibold px-8 py-4 rounded-full hover:bg-umngotTealDark transition-colors"
            >
              Read the December note
            </Link>
            <Link
              href="/#discover"
              className="inline-flex items-center justify-center border border-pineInk/25 text-pineInk text-base font-semibold px-8 py-4 rounded-full hover:border-umngotTeal hover:text-umngotTeal transition-colors"
            >
              Explore Meghalaya
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
