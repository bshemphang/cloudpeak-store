'use client';

import { useState } from 'react';
import Link from 'next/link';
import { SITE } from '../lib/site';

type Story = {
  place: string;
  title: string;
  body: string;
  href: string;
  linkLabel: string;
  img: string;
  alt: string;
  credit: string;
};

// Places told plainly. No invented people, quotes, or biographies: the
// stories are the places themselves, checked the same way as the guides.
const stories: Story[] = [
  {
    place: 'Shillong',
    title: 'The city that starts early',
    body: 'Police Bazar is where the city starts the day: shutters up, shared cabs loading, breakfast stalls opening. It is also where most trips begin, and where the evening ends, because this is the corner the cabs come back to.',
    href: '/destinations/shillong',
    linkLabel: 'Read the Shillong guide',
    img: '/media/documentary/police-bazar-road.webp',
    alt: 'Police Bazar Road in Shillong in the morning',
    credit: 'ANKAN, CC BY-SA 4.0',
  },
  {
    place: 'Dawki',
    title: 'The river that carries boats',
    body: 'The Umngot at Dawki is clearest from November to February, when the water turns glass green and the riverbed shows through. Wooden boats cross under the suspension bridge, and the best light is late morning.',
    href: '/destinations/dawki',
    linkLabel: 'Read the Dawki guide',
    img: '/media/destinations/umngot-river.webp',
    alt: 'Wooden boats on the clear Umngot River at Dawki',
    credit: 'Vikramjit Kakati, CC BY-SA 4.0',
  },
  {
    place: 'Mawphlang',
    title: 'The forest that keeps its rules',
    body: 'The grove at Mawphlang is protected ground. Inside it stand ancient monoliths, and the forest around them is left as it is. The entrance sign is photographed; the interior waits for a real walk before any guide is published.',
    href: '/#field-log',
    linkLabel: 'See what is being checked',
    img: '/media/destinations/mawphlang-forest.webp',
    alt: 'Entrance sign at Mawphlang Sacred Forest',
    credit: 'Daniel Romanson, CC0 1.0',
  },
];

export default function LocalStories() {
  const [index, setIndex] = useState(0);
  const story = stories[index];
  const go = (dir: 1 | -1) =>
    setIndex((i) => (i + dir + stories.length) % stories.length);

  return (
    <section id="local-stories" className="bg-riverMist py-20 sm:py-32 overflow-hidden scroll-mt-20">
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8">
        <p data-reveal="rise" className="eyebrow text-umngotTeal">
          People, places, local stories
        </p>
        <h2
          data-reveal="rise"
          className="font-display font-semibold leading-[1.02] text-pineInk mt-4 text-[clamp(2.6rem,6vw,5.5rem)] max-w-3xl"
        >
          Places, told <span className="italic font-medium">plainly.</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center mt-14 sm:mt-20">
          {/* Circular photograph, the Chania portrait idea without fake portraits */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-start">
            <div className="relative w-[78vw] max-w-[560px]">
            <div
              key={story.img}
              className="relative w-full aspect-square rounded-full overflow-hidden bg-mistSurface"
            >
              <img
                src={story.img}
                alt={story.alt}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover" style={story.place === 'Mawphlang' ? { objectPosition: '30% center' } : undefined}
              />
            </div>
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-40 rounded-b-full bg-gradient-to-t from-deepForest/80 to-transparent pointer-events-none" />
            <p
              key={story.place}
              className="absolute bottom-7 left-1/2 -translate-x-1/2 font-display font-semibold text-cloudPaper leading-none text-[clamp(2.6rem,6vw,5.5rem)] whitespace-nowrap"
            >
              {story.place}
            </p>
            </div>
          </div>

          <div key={story.place + '-text'} className="lg:col-span-6 lg:pl-10">
            <p className="font-mono text-[12px] tracking-[0.18em] uppercase text-pineMuted">
              {index + 1} / {stories.length} · {story.place}
            </p>
            <h3
              key={story.title}
              className="font-display text-4xl sm:text-5xl font-semibold leading-tight text-pineInk mt-4"
            >
              {story.title}
            </h3>
            <p className="text-base sm:text-lg text-pineMuted leading-relaxed mt-5 max-w-measure">
              {story.body}
            </p>
            <Link
              href={story.href}
              className="inline-flex items-center gap-2 text-base font-bold text-umngotTealDark underline underline-offset-4 hover:text-umngotTeal mt-6"
            >
              {story.linkLabel}
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
                <path d="M1 5h11M9 1l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-pineMuted/70 mt-4">
              Photo: {story.credit}
            </p>

            <div className="flex items-center gap-4 mt-10">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous story"
                className="w-12 h-12 rounded-full border border-pineInk/25 text-pineInk inline-flex items-center justify-center hover:border-umngotTeal hover:text-umngotTeal transition-colors"
              >
                <svg width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden="true">
                  <path d="M17 6H2M6 1L1 6l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next story"
                className="w-12 h-12 rounded-full border border-pineInk/25 text-pineInk inline-flex items-center justify-center hover:border-umngotTeal hover:text-umngotTeal transition-colors"
              >
                <svg width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden="true">
                  <path d="M1 6h15M12 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <div className="flex gap-2 ml-2" aria-hidden="true">
                {stories.map((s, i) => (
                  <span
                    key={s.place}
                    className={`block h-1.5 rounded-full transition-all duration-500 ${
                      i === index ? 'w-8 bg-umngotTeal' : 'w-1.5 bg-pineInk/25'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div
          data-reveal="rise"
          className="mt-20 border-t border-pineInk/15 pt-8 flex flex-col sm:flex-row sm:items-baseline justify-between gap-4"
        >
          <p className="text-base text-pineMuted leading-relaxed max-w-2xl">
            No invented quotes, names, or biographies. Local knowledge and corrections are
            welcome, and anything contributed is published only with permission.
          </p>
          <a
            href={`mailto:${SITE.email}?subject=Local%20knowledge%20for%20Cloudpeak`}
            className="shrink-0 text-base font-bold text-umngotTealDark underline underline-offset-4 hover:text-umngotTeal"
          >
            Share a correction
          </a>
        </div>
      </div>
    </section>
  );
}
