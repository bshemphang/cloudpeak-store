'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import ParallaxImage from './ParallaxImage';
import { ChapterVideo, ChapterRail, Credit } from './ChapterBits';
import { gsap, prefersReducedMotion } from '../lib/motion';

const CHAPTERS = [
  { id: 'chapter-land', num: '01', label: 'The land' },
  { id: 'chapter-water', num: '02', label: 'The water' },
  { id: 'chapter-forest', num: '03', label: 'The forest' },
  { id: 'chapter-trail', num: '04', label: 'The trail' },
  { id: 'chapter-city', num: '05', label: 'The city' },
  { id: 'chapter-waterfalls', num: '06', label: 'The waterfalls' },
];

const ROUTE_STOPS = ['Shillong', 'Sohra', 'Nongriat', 'Dawki'];

function GuideLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1.5 text-base font-bold text-umngotTealDark underline underline-offset-4 hover:text-umngotTeal"
    >
      {children}
      <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
        <path d="M1 5h11M9 1l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Link>
  );
}

export default function StoryChapters() {
  const [active, setActive] = useState('chapter-land');
  const sectionRef = useRef<HTMLElement>(null);

  // The living river thread: one authored path weaving through the chapters,
  // drawn by scroll. Static and complete under reduced motion.
  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-river-thread]',
        { strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            end: 'bottom 55%',
            scrub: 0.6,
          },
        },
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    for (const c of CHAPTERS) {
      const el = document.getElementById(c.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <section id="chapters" ref={sectionRef} className="relative scroll-mt-20 overflow-hidden">
      <ChapterRail chapters={CHAPTERS} active={active} />

      {/* River thread overlay. Decorative: the route order is stated in text
          in chapter 04, this line is never presented as an exact road. */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full z-10 pointer-events-none"
        viewBox="0 0 100 1000"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          data-river-thread
          d="M 14 0 C 42 55, 80 85, 86 155 C 92 225, 32 255, 18 330 C 5 402, 55 448, 79 518 C 96 572, 40 638, 20 708 C 3 768, 46 838, 71 908 C 84 945, 62 978, 50 1000"
          stroke="#178775"
          strokeOpacity="0.45"
          strokeWidth="1.25"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          pathLength={1}
          strokeDasharray={1}
        />
      </svg>

      {/* Section header */}
      <div className="max-w-wide mx-auto px-4 sm:px-6 pt-16 sm:pt-24 pb-10">
        <p data-reveal="rise" className="eyebrow text-umngotTeal mb-3">The Meghalaya journey, in six chapters</p>
        <h2 data-reveal="rise" className="font-display font-semibold leading-[1.02] text-pineInk text-[clamp(2.6rem,6vw,5.5rem)] max-w-4xl">
          Follow the river <span className="italic font-medium">down the hills.</span>
        </h2>
        <p data-reveal="rise" className="text-base sm:text-lg text-pineMuted leading-relaxed mt-5 max-w-measure">
          One thread runs through the chapters: Shillong to Sohra to Nongriat to Dawki.
          Each chapter is a place, with its own photograph and its own guide. Start anywhere.
        </p>
      </div>

      {/* Chapter 01: The land. Full-bleed panoramic, headline over the lower third. */}
      <article id="chapter-land" className="scroll-mt-20">
        <div className="relative">
          <ParallaxImage
            src="/media/destinations/laitlum-panoramic.webp"
            alt="Wide panoramic view over the green Laitlum canyon, layered forested ridges under a clear blue sky"
            className="relative overflow-hidden h-[62svh] min-h-[420px]"
            imgClassName="h-full w-full object-cover scale-[1.08]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-deepForest/70 via-transparent to-transparent pointer-events-none" aria-hidden="true" />
          <div className="absolute inset-x-0 bottom-0">
            <div className="max-w-wide mx-auto px-4 sm:px-6 pb-8">
              <p className="eyebrow text-cloudPaper/80">Chapter 01 · The land</p>
              <h2 className="h-section text-cloudPaper max-w-3xl mt-3">The hills are the beginning.</h2>
            </div>
          </div>
        </div>
        <div className="max-w-wide mx-auto px-4 sm:px-6 py-10 sm:py-14 grid md:grid-cols-12 gap-8">
          <p className="md:col-span-7 text-base sm:text-lg text-pineMuted leading-relaxed">
            The Laitlum viewpoint is the first stop for most people who come to understand the
            Khasi Hills. Ridges fall away to the south, one after the other, until the valley
            haze takes them. Go early, before the day crowds arrive.
          </p>
          <div className="md:col-span-5">
            <GuideLink href="/destinations/laitlum">Read the Laitlum guide</GuideLink>
            <p className="font-mono text-[11px] leading-relaxed text-pineMuted mt-4">
              No field check yet. Laitlum is listed as pending its first check.
            </p>
            <div className="mt-3">
              <Credit
                kind="Photo"
                creator="ANKAN"
                licence="CC BY-SA 4.0"
                href="https://commons.wikimedia.org/wiki/File:Laitlum_Canyon.jpg"
                note="Resized to WebP."
              />
            </div>
          </div>
        </div>
      </article>

      {/* Chapter 02: The water. Full-bleed river photo, then the Dawki boating film. */}
      <article id="chapter-water" className="scroll-mt-20">
        <div className="relative">
          <ParallaxImage
            src="/media/destinations/umngot-river.webp"
            alt="A wooden boat with three people on the clear green Umngot River at Dawki, a suspension bridge spanning the forested gorge behind"
            className="relative overflow-hidden h-[72svh] min-h-[480px]"
            imgClassName="h-full w-full object-cover scale-[1.08]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-deepForest/70 via-transparent to-transparent pointer-events-none" aria-hidden="true" />
          <div className="absolute inset-x-0 bottom-0">
            <div className="max-w-wide mx-auto px-4 sm:px-6 pb-8">
              <p className="eyebrow text-cloudPaper/80">Chapter 02 · The water</p>
              <h2 className="h-section text-cloudPaper max-w-3xl mt-3">Where the river becomes the journey.</h2>
            </div>
          </div>
        </div>
        <div className="max-w-wide mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <div className="grid md:grid-cols-12 gap-8">
            <p className="md:col-span-7 text-base sm:text-lg text-pineMuted leading-relaxed">
              The Umngot at Dawki is clearest from November to February, when the water turns
              glass green and the riverbed shows through. Boats cross under the suspension
              bridge, and the best light is 10:30 AM to 1:30 PM.
            </p>
            <div className="md:col-span-5">
              <GuideLink href="/destinations/dawki">Read the Dawki guide</GuideLink>
              <div className="mt-3">
                <Credit
                  kind="Photo"
                  creator="Vikramjit Kakati"
                  licence="CC BY-SA 4.0"
                  href="https://commons.wikimedia.org/wiki/File:Umngot_river,_Dawki.jpg"
                  note="Resized to WebP."
                />
              </div>
            </div>
          </div>
          <ChapterVideo
            mp4="/media/video/dawki-boating.mp4"
            webm="/media/video/dawki-boating.webm"
            label="Boating at Dawki"
            className="max-w-5xl mx-auto mt-10"
            credit={
              <>
                Sunitasaikia via{' '}
                <a href="https://commons.wikimedia.org/wiki/File:Boating_@_Dawki,_Shillong.webm" target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-umngotTeal">
                  Wikimedia Commons
                </a>{' '}
                (CC BY 4.0). Rescaled to 960x540, no audio. Boat-level footage of the Umngot gorge, Dawki only.
              </>
            }
          />
        </div>
      </article>

      {/* Chapter 03: The forest. Light editorial section, two photographs side by side. */}
      <article id="chapter-forest" className="scroll-mt-20">
        <div className="max-w-wide mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <p className="eyebrow text-umngotTeal mb-3">Chapter 03 · The forest</p>
          <h2 className="h-section text-pineInk max-w-3xl">Into the living forest.</h2>
          <div className="grid md:grid-cols-12 gap-6 mt-10">
            <figure className="md:col-span-7">
              <div className="photo-zoom overflow-hidden">
                <img
                  src="/media/destinations/mawphlang-forest.webp"
                  alt="Wooden entrance sign reading Mawphlang Sacred Forest in a grassy field with forest behind"
                  loading="lazy"
                  className="w-full aspect-[16/9] object-cover"
                />
              </div>
              <figcaption className="font-mono text-[11px] leading-relaxed text-pineMuted mt-2">
                The entrance sign at Mawphlang Sacred Forest, not the forest interior.
              </figcaption>
              <div className="mt-1">
                <Credit
                  kind="Photo"
                  creator="Daniel Romanson"
                  licence="CC0 1.0"
                  href="https://commons.wikimedia.org/wiki/File:Mawphlang_Sacred_Forest_of_India.jpg"
                  note="Resized to WebP."
                />
              </div>
            </figure>
            <figure className="md:col-span-5">
              <div className="photo-zoom overflow-hidden">
                <img
                  src="/images/mawphlang-grove-2.webp"
                  alt="Four standing monoliths in an open grassy field at Mawphlang sacred grove, forest behind"
                  loading="lazy"
                  className="w-full aspect-[16/9] md:aspect-auto md:h-full object-cover"
                />
              </div>
              <figcaption className="font-mono text-[11px] leading-relaxed text-pineMuted mt-2">
                Monoliths in the grove.
              </figcaption>
              <div className="mt-1">
                <Credit
                  kind="Photo"
                  creator="ChanduBandi"
                  licence="CC BY 4.0"
                  href="https://commons.wikimedia.org/wiki/File:Monoliths_at_mawphlang_sacred_forest.jpg"
                  note="Resized to WebP."
                />
              </div>
            </figure>
          </div>
          <div className="grid md:grid-cols-12 gap-8 mt-10">
            <p className="md:col-span-7 text-base sm:text-lg text-pineMuted leading-relaxed">
              The grove at Mawphlang is protected ground. Inside it stand ancient monoliths,
              and the forest around them is left as it is. It is a short drive from Shillong,
              and a good first forest walk before the longer trails.
            </p>
            <div className="md:col-span-5 flex flex-col gap-3 items-start">
              <GuideLink href="/destinations/nongriat">See the Nongriat trail guide</GuideLink>
              <GuideLink href="/#plan">Plan the route</GuideLink>
            </div>
          </div>
        </div>
      </article>

      {/* Chapter 04: The trail. Dark section, sticky photograph, scrolling text. */}
      <article id="chapter-trail" className="scroll-mt-20 bg-deepForest text-cloudPaper">
        <div className="max-w-wide mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <p className="eyebrow text-cloudPaper/60 mb-3">Chapter 04 · The trail</p>
          <h2 className="h-section max-w-3xl">Beautiful views have a way back down.</h2>
          <div className="grid md:grid-cols-2 gap-10 mt-10">
            <div className="md:sticky md:top-24 self-start">
              <div className="photo-zoom overflow-hidden">
                <img
                  src="/media/trails/living-root-bridge.webp"
                  alt="A living root bridge of woven tree roots with stone steps leading up through forest, a woman in a sari standing at the side"
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
              <p className="font-mono text-[11px] leading-relaxed text-cloudPaper/60 mt-2">
                A living root bridge on the trail to Nongriat. This is a single-tier bridge,
                not the Double Decker.
              </p>
              <p className="font-mono text-[11px] leading-relaxed text-cloudPaper/60 mt-1">
                Photo: Harsh25thakkar via{' '}
                <a href="https://commons.wikimedia.org/wiki/File:The_living_root_bridge.jpg" target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-cloudPaper">
                  Wikimedia Commons
                </a>{' '}
                (CC BY-SA 4.0). Resized to WebP.
              </p>
            </div>
            <div>
              <div className="border-t border-cloudPaper/20 pt-6">
                <h3 className="text-lg font-bold">A full day, down and back up</h3>
                <p className="text-base text-cloudPaper/75 leading-relaxed mt-2">
                  The walk to Nongriat takes the whole day. The Double Decker Living Root Bridge
                  sits at the bottom of the valley, and the way back is a long climb.
                </p>
              </div>
              <div className="border-t border-cloudPaper/20 pt-6 mt-8">
                <h3 className="text-lg font-bold">Closed on Sundays</h3>
                <p className="text-base text-cloudPaper/75 leading-relaxed mt-2">
                  The Double Decker bridge is closed to day visitors on Sundays. Plan any other
                  day of the week.
                </p>
              </div>
              <div className="border-t border-cloudPaper/20 pt-6 mt-8">
                <h3 className="text-lg font-bold">Leave before the light goes</h3>
                <p className="text-base text-cloudPaper/75 leading-relaxed mt-2">
                  Winter sunset is about 4:30 PM. Start the return climb with time to spare,
                  and carry water and shoes with grip.
                </p>
              </div>
              <div className="mt-10">
                <Link
                  href="/destinations/nongriat"
                  className="inline-flex items-center gap-1.5 text-base font-bold text-cloudPaper underline underline-offset-4 hover:text-white"
                >
                  Read the Nongriat guide
                  <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
                    <path d="M1 5h11M9 1l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>
              <div className="mt-12">
                <p className="eyebrow text-cloudPaper/60 mb-4">The route, in order</p>
                <ol className="flex items-center">
                  {ROUTE_STOPS.map((stop, i) => (
                    <li key={stop} className="flex items-center flex-1 last:flex-none">
                      <span className="flex flex-col items-start gap-2">
                        <span className="block h-2.5 w-2.5 rounded-full bg-umngotTeal border border-cloudPaper/40" aria-hidden="true" />
                        <span className="font-mono text-[11px] tracking-wide uppercase text-cloudPaper/80 whitespace-nowrap">{stop}</span>
                      </span>
                      {i < ROUTE_STOPS.length - 1 && (
                        <span className="flex-1 h-px bg-cloudPaper/30 mx-3 mb-5" aria-hidden="true" />
                      )}
                    </li>
                  ))}
                </ol>
                <p className="font-mono text-[11px] leading-relaxed text-cloudPaper/60 mt-4">
                  Illustrative route. No times or fares are shown.
                </p>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Chapter 05: The city. Portrait street photo beside text, then night photo and vertical film. */}
      <article id="chapter-city" className="scroll-mt-20">
        <div className="max-w-wide mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <p className="eyebrow text-umngotTeal mb-3">Chapter 05 · The city</p>
          <h2 className="h-section text-pineInk max-w-3xl">Shillong, beyond the first impression.</h2>
          <div className="grid md:grid-cols-12 gap-8 mt-10">
            <figure className="md:col-span-5">
              <div className="photo-zoom overflow-hidden">
                <img
                  src="/media/documentary/police-bazar-road.webp"
                  alt="Police Bazar Road in Shillong on a clear morning, shops and signs on both sides, people walking down the street"
                  loading="lazy"
                  className="w-full aspect-[3/4] object-cover"
                  style={{ objectPosition: 'center 65%' }}
                />
              </div>
              <figcaption className="font-mono text-[11px] leading-relaxed text-pineMuted mt-2">
                Police Bazar Road in the morning.
              </figcaption>
              <div className="mt-1">
                <Credit
                  kind="Photo"
                  creator="ANKAN"
                  licence="CC BY-SA 4.0"
                  href="https://commons.wikimedia.org/wiki/File:Police_Bazar_Road,_Shillong_in_Morning.jpg"
                  note="Resized to WebP."
                />
              </div>
            </figure>
            <div className="md:col-span-7">
              <p className="text-base sm:text-lg text-pineMuted leading-relaxed">
                Police Bazar is where the city starts the day: shutters up, shared cabs loading,
                breakfast stalls opening. It is also where most trips begin, and where the
                evening ends, because this is the corner the cabs come back to.
              </p>
              <p className="text-base sm:text-lg text-pineMuted leading-relaxed mt-4">
                Come back after dark and the same streets run on a different clock. Night
                returns need planning, and the December events note covers the Dec 12 and
                Winter Tales nights in detail.
              </p>
              <div className="flex flex-col gap-3 items-start mt-8">
                <GuideLink href="/destinations/shillong">Read the Shillong guide</GuideLink>
                <GuideLink href="/shillong-december-events-notes">December events and night returns</GuideLink>
              </div>
            </div>
          </div>
          <div className="grid md:grid-cols-12 gap-6 mt-10">
            <figure className="md:col-span-8">
              <div className="relative overflow-hidden h-[420px] sm:h-[520px]">
                <img
                  src="/media/documentary/shillong-night.webp"
                  alt="Shillong at night, house lights spread across dark hills"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{ objectPosition: 'center 75%' }}
                />
              </div>
              <figcaption className="font-mono text-[11px] leading-relaxed text-pineMuted mt-2">
                Shillong after dark.
              </figcaption>
              <div className="mt-1">
                <Credit
                  kind="Photo"
                  creator="Prabhat114"
                  licence="CC BY-SA 4.0"
                  href="https://commons.wikimedia.org/wiki/File:Shillong_at_Night,_Shillong,_Meghalaya.jpg"
                  note="Resized to WebP."
                />
              </div>
            </figure>
            <div className="md:col-span-4">
              <div className="h-[420px] sm:h-[520px]">
                <ChapterVideo
                  mp4="/media/video/shillong-vertical.mp4"
                  webm="/media/video/shillong-vertical.webm"
                  label="A quiet river"
                  portrait
                  fill
                  showCaption={false}
                  className="h-full"
                  credit={
                    <>
                      Massifs via{' '}
                      <a href="https://commons.wikimedia.org/wiki/File:Beauty_of_Shillong.webm" target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-umngotTeal">
                        Wikimedia Commons
                      </a>{' '}
                      (CC BY-SA 4.0). Rescaled to 720x1280, no audio. Portrait, never stretched.
                    </>
                  }
                />
              </div>
              <p className="font-mono text-[11px] leading-relaxed text-pineMuted mt-2">
                Video: Massifs via{' '}
                <a href="https://commons.wikimedia.org/wiki/File:Beauty_of_Shillong.webm" target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-umngotTeal">
                  Wikimedia Commons
                </a>{' '}
                (CC BY-SA 4.0). Rescaled to 720x1280, no audio. Portrait, never stretched.
              </p>
            </div>
          </div>
        </div>
      </article>

      {/* Chapter 06: The waterfalls. Full-bleed falls photo, then the Prut Falls film. */}
      <article id="chapter-waterfalls" className="scroll-mt-20">
        <div className="relative">
          <ParallaxImage
            src="/media/destinations/nohkalikai-falls.webp"
            alt="Nohkalikai Falls plunging down a forested cliff into a pool, mist over the gorge"
            className="relative overflow-hidden h-[72svh] min-h-[480px]"
            imgClassName="h-full w-full object-cover scale-[1.08]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-deepForest/70 via-transparent to-transparent pointer-events-none" aria-hidden="true" />
          <div className="absolute inset-x-0 bottom-0">
            <div className="max-w-wide mx-auto px-4 sm:px-6 pb-8">
              <p className="eyebrow text-cloudPaper/80">Chapter 06 · The waterfalls</p>
              <h2 className="h-section text-cloudPaper max-w-3xl mt-3">Sohra, where the landscape changes.</h2>
            </div>
          </div>
        </div>
        <div className="max-w-wide mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <div className="grid md:grid-cols-12 gap-8">
            <div className="md:col-span-7">
              <p className="text-base sm:text-lg text-pineMuted leading-relaxed">
                Sohra&apos;s waterfalls run thin from December to February, while the dry season
                is the best trail window. Nohkalikai falls into a pool below the cliff, and the
                mist hangs over the gorge long after the rain has stopped.
              </p>
              <div className="mt-8">
                <GuideLink href="/destinations/sohra">Read the Sohra guide</GuideLink>
              </div>
              <div className="mt-3">
                <Credit
                  kind="Photo"
                  creator="Rupak Sarkar"
                  licence="CC BY-SA 4.0"
                  href="https://commons.wikimedia.org/wiki/File:Nohkalikai_falls,_Meghalaya.jpg"
                  note="Resized to WebP."
                />
              </div>
            </div>
            <ChapterVideo
              mp4="/media/video/prut-falls.mp4"
              webm="/media/video/prut-falls.webm"
              label="Prut Falls, Cherrapunji"
              portrait
              className="md:col-span-5 max-w-[320px] w-full"
              credit={
                <>
                  Lifeingreens via{' '}
                  <a href="https://commons.wikimedia.org/wiki/File:Prut_falls,_Cherrapunji_Meghalaya,_India.webm" target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-umngotTeal">
                    Wikimedia Commons
                  </a>{' '}
                  (CC BY-SA 4.0). Rescaled to 720x1280, no audio. Sohra waterfall story only.
                </>
              }
            />
          </div>
        </div>
      </article>
    </section>
  );
}
