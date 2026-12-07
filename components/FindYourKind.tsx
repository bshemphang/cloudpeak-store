'use client';

import { useMemo, useRef, useState } from 'react';
import Link from 'next/link';

type Point = {
  place: string;
  title: string;
  sentence: string;
  keywords: string;
  href?: string;
  status?: string;
  img: string;
  x: number;
  y: number;
};

type Feeling = {
  id: string;
  label: string;
  word: string;
  wordClass: string;
  anchor: { x: number; y: number };
  points: Point[];
};

const feelings: Feeling[] = [
  {
    id: 'quiet',
    label: 'Find quiet',
    word: 'Quiet',
    wordClass: 'left-[2%] top-[4%]',
    anchor: { x: 14, y: 12 },
    points: [
      {
        place: 'Laitlum',
        title: 'Ridges above the valley',
        sentence: 'Dry grass ridges and a long view. The guide is live, the field check is still pending.',
        keywords: 'Ridges · Wind · Long view',
        href: '/destinations/laitlum',
        img: '/media/destinations/laitlum-panoramic.webp',
        x: 22, y: 26,
      },
      {
        place: 'Mawphlang',
        title: 'The sacred forest',
        sentence: 'A sacred forest with rules older than the road to it. Notes are in progress, nothing invented meanwhile.',
        keywords: 'Forest · Rules · Silence',
        status: 'Notes in progress',
        img: '/media/destinations/mawphlang-forest.webp',
        x: 8, y: 44,
      },
      {
        place: 'Shillong',
        title: 'December mornings',
        sentence: 'December in Shillong, checked street by street: closures, cash, and getting home after dark.',
        keywords: 'Streets · Winter · Local pace',
        href: '/shillong-december-events-notes',
        img: '/media/documentary/shillong-night.webp',
        x: 30, y: 12,
      },
    ],
  },
  {
    id: 'water',
    label: 'Follow the water',
    word: 'Water',
    wordClass: 'right-[2%] top-[6%] text-right',
    anchor: { x: 86, y: 14 },
    points: [
      {
        place: 'Dawki',
        title: 'The clear river',
        sentence: 'The Umngot runs clearest from November to February. Best light is late morning.',
        keywords: 'Umngot · Boats · Clear season',
        href: '/destinations/dawki',
        img: '/media/destinations/umngot-river.webp',
        x: 74, y: 30,
      },
      {
        place: 'Sohra',
        title: 'Waterfalls, honestly thin',
        sentence: 'Waterfalls run thin from December to February. The dry season is the trail window.',
        keywords: 'Falls · Gorge · Dry season',
        href: '/destinations/sohra',
        img: '/media/destinations/nohkalikai-falls.webp',
        x: 90, y: 42,
      },
      {
        place: 'Shnongpdeng',
        title: 'Downstream',
        sentence: 'Downstream of Dawki on the same river. Notes are in progress.',
        keywords: 'River · Downstream · Pending',
        status: 'Notes in progress',
        img: '/media/destinations/umngot-river.webp',
        x: 64, y: 14,
      },
    ],
  },
  {
    id: 'forest',
    label: 'Go deeper into the forest',
    word: 'Forest',
    wordClass: 'left-[4%] bottom-[16%]',
    anchor: { x: 16, y: 78 },
    points: [
      {
        place: 'Nongriat',
        title: 'Living roots',
        sentence: 'Roots grown into bridges over generations. This photograph is a single tier bridge, not the Double Decker.',
        keywords: 'Roots · Bridges · Generations',
        href: '/destinations/nongriat',
        img: '/media/trails/living-root-bridge.webp',
        x: 28, y: 66,
      },
      {
        place: 'Mawphlang',
        title: 'The old forest',
        sentence: 'Entrance sign photographed, forest interior not yet. The guide waits for a real walk.',
        keywords: 'Sacred · Old growth · Pending',
        status: 'Notes in progress',
        img: '/media/destinations/mawphlang-forest.webp',
        x: 10, y: 88,
      },
      {
        place: 'Sohra',
        title: 'Gorge paths',
        sentence: 'The landscape changes fast here: plateau, gorge, and weather that rewrites plans.',
        keywords: 'Plateau · Gorge · Weather',
        href: '/destinations/sohra',
        img: '/media/destinations/nohkalikai-falls.webp',
        x: 38, y: 84,
      },
    ],
  },
  {
    id: 'trail',
    label: 'Take the long trail',
    word: 'Trail',
    wordClass: 'right-[4%] bottom-[20%] text-right',
    anchor: { x: 84, y: 74 },
    points: [
      {
        place: 'Nongriat',
        title: 'The way back down',
        sentence: 'A full day down and back. Closed on Sundays. Winter sunset is about 4:30 PM.',
        keywords: 'Full day · Steps · Sunset',
        href: '/destinations/nongriat',
        img: '/media/trails/living-root-bridge.webp',
        x: 70, y: 62,
      },
      {
        place: 'Laitlum',
        title: 'The ridge walk',
        sentence: 'A ridge walk above the valley. Go for the view, carry water, check the guide first.',
        keywords: 'Ridge · Viewpoint · Water',
        href: '/destinations/laitlum',
        img: '/media/hero/laitlum-canyon-hero.webp',
        x: 88, y: 88,
      },
      {
        place: 'Dawki',
        title: 'The road to the river',
        sentence: 'The road to the river is half the journey. Shared cabs, cash, and timing in the guide.',
        keywords: 'Road · Cabs · Timing',
        href: '/destinations/dawki',
        img: '/media/destinations/umngot-river.webp',
        x: 58, y: 86,
      },
    ],
  },
  {
    id: 'local',
    label: 'Explore local life',
    word: 'Local life',
    wordClass: 'left-1/2 -translate-x-1/2 top-[40%] text-center',
    anchor: { x: 50, y: 48 },
    points: [
      {
        place: 'Shillong',
        title: 'Police Bazar and beyond',
        sentence: 'Shared cab corners, Sunday closures, and what stays open when the town rests.',
        keywords: 'Bazar · Cabs · Sundays',
        href: '/destinations/shillong',
        img: '/media/documentary/police-bazar-road.webp',
        x: 42, y: 36,
      },
      {
        place: 'Winter Tales',
        title: 'December at Ward\u2019s Lake',
        sentence: 'Winter Tales at Ward\u2019s Lake, December 17 to 19. Rules, tickets, and transport home.',
        keywords: 'Festival · December · Lake',
        href: '/shillong-december-events-notes',
        img: '/media/documentary/shillong-night.webp',
        x: 58, y: 34,
      },
      {
        place: 'Dawki',
        title: 'Boats on the Umngot',
        sentence: 'Wooden boats on the Umngot. Prices are reported, not verified, and labelled that way.',
        keywords: 'Boats · River · Honest prices',
        href: '/destinations/dawki',
        img: '/media/destinations/umngot-river.webp',
        x: 50, y: 60,
      },
    ],
  },
];

const allPoints = feelings.flatMap((f) =>
  f.points.map((p) => ({ ...p, feeling: f })),
);

function PointCard({ point }: { point: (typeof allPoints)[number] }) {
  const flip = point.x > 60;
  return (
    <div
      className="absolute z-20 w-[300px] bg-cloudPaper text-pineInk shadow-2xl"
      style={{
        left: flip ? undefined : `calc(${point.x}% + 28px)`,
        right: flip ? `calc(${100 - point.x}% + 28px)` : undefined,
        top: `calc(${point.y}% - 40px)`,
      }}
    >
      <img src={point.img} alt="" className="w-full aspect-[16/10] object-cover" loading="lazy" />
      <div className="p-5">
        <p className="eyebrow text-umngotTeal">{point.place}</p>
        <h3 className="font-display text-[26px] font-semibold leading-tight mt-2">{point.title}</h3>
        <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-sohraAmber mt-2">
          {point.keywords}
        </p>
        <p className="text-sm text-pineMuted leading-relaxed mt-3">{point.sentence}</p>
        {point.href ? (
          <Link
            href={point.href}
            className="inline-flex items-center gap-2 text-sm font-bold text-umngotTealDark underline underline-offset-4 hover:text-umngotTeal mt-4"
          >
            Read the guide
            <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
              <path d="M1 5h11M9 1l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        ) : (
          <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-sohraAmber mt-4">
            {point.status}
          </p>
        )}
      </div>
    </div>
  );
}

// Find your kind of Meghalaya. Desktop: a constellation of fifteen points
// under five feeling words, hover or focus to open a card. Mobile: feeling
// chips with a swipeable snap rail. Same grounded content both ways.
export default function FindYourKind() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [feelingId, setFeelingId] = useState('quiet');
  const railRef = useRef<HTMLDivElement>(null);

  const active = useMemo(
    () => allPoints.find((p) => `${p.feeling.id}-${p.place}-${p.title}` === activeId) ?? null,
    [activeId],
  );
  const feeling = feelings.find((f) => f.id === feelingId) ?? feelings[0];

  return (
    <section id="find-your-kind" className="relative bg-deepForest text-cloudPaper py-20 sm:py-32 pb-32 sm:pb-40 overflow-hidden scroll-mt-20">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#FBFBF9] to-transparent pointer-events-none" />
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8">
        <p data-reveal="rise" className="eyebrow text-cloudPaper/60">
          Find your kind of Meghalaya
        </p>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mt-4">
          <h2
            data-reveal="rise"
            className="font-display font-semibold leading-[1.02] text-[clamp(2.6rem,6vw,5.5rem)] max-w-3xl"
          >
            Meghalaya is not
            <span className="italic font-medium"> one feeling.</span>
          </h2>
          <p data-reveal="rise" className="text-base sm:text-lg text-cloudPaper/70 leading-relaxed max-w-md">
            Quiet ridges, clear rivers, old forest, long trails, local life. Pick the feeling,
            the places follow.
          </p>
        </div>

        {/* Desktop constellation */}
        <div
          className="relative hidden lg:block mt-10 h-[880px]"
          onMouseLeave={() => setActiveId(null)}
        >
          {feelings.map((f) => (
            <span
              key={f.id}
              aria-hidden="true"
              className={`absolute font-display font-medium leading-none text-cloudPaper/[0.13] text-[clamp(5rem,8.5vw,9.5rem)] select-none pointer-events-none ${f.wordClass}`}
            >
              {f.word}
            </span>
          ))}

          <svg
            aria-hidden="true"
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            {allPoints.map((p) => {
              const id = `${p.feeling.id}-${p.place}-${p.title}`;
              const isActive = id === activeId;
              return (
                <line
                  key={id}
                  x1={p.feeling.anchor.x}
                  y1={p.feeling.anchor.y}
                  x2={p.x}
                  y2={p.y}
                  stroke={isActive ? '#E8EEEA' : '#FBFBF9'}
                  strokeOpacity={isActive ? 0.85 : 0.14}
                  strokeWidth={isActive ? 1.4 : 1}
                  vectorEffect="non-scaling-stroke"
                  className="transition-all duration-500"
                />
              );
            })}
          </svg>

          {allPoints.map((p) => {
            const id = `${p.feeling.id}-${p.place}-${p.title}`;
            const isActive = id === activeId;
            return (
              <button
                key={id}
                type="button"
                aria-label={`${p.place}: ${p.title}. ${p.feeling.label}`}
                aria-expanded={isActive}
                onMouseEnter={() => setActiveId(id)}
                onFocus={() => setActiveId(id)}
                onClick={() => setActiveId(isActive ? null : id)}
                className="absolute z-10 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2.5 group"
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
              >
                <span className="relative flex items-center justify-center">
                  {isActive && (
                    <span aria-hidden="true" className="atlas-ring absolute w-6 h-6 rounded-full border border-riverMist" />
                  )}
                  <span
                    aria-hidden="true"
                    className={`block rounded-full transition-all duration-300 ${
                      isActive ? 'w-3 h-3 bg-riverMist' : 'w-2 h-2 bg-cloudPaper/70 group-hover:bg-cloudPaper'
                    }`}
                  />
                </span>
                <span
                  className={`font-display text-lg whitespace-nowrap transition-colors ${
                    isActive ? 'text-cloudPaper' : 'text-cloudPaper/75 group-hover:text-cloudPaper'
                  }`}
                >
                  {p.place}
                </span>
              </button>
            );
          })}

          {active && <PointCard point={active} />}

          <p className="absolute bottom-0 left-0 font-mono text-[11px] tracking-[0.2em] uppercase text-cloudPaper/45">
            Move to explore · Fifteen points, five feelings
          </p>
        </div>

        {/* Mobile and tablet: chips plus snap rail */}
        <div className="lg:hidden mt-10">
          <div className="flex gap-2 overflow-x-auto pb-2 -mx-5 px-5" role="tablist" aria-label="Feelings">
            {feelings.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={feelingId === f.id}
                onClick={() => {
                  setFeelingId(f.id);
                  railRef.current?.scrollTo({ left: 0 });
                }}
                className={`shrink-0 rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors ${
                  feelingId === f.id
                    ? 'bg-cloudPaper text-deepForest border-cloudPaper'
                    : 'border-cloudPaper/35 text-cloudPaper/85'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div
            ref={railRef}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory mt-6 -mx-5 px-5 pb-4"
            aria-label={`${feeling.label} places`}
          >
            {feeling.points.map((p) => (
              <article
                key={`${p.place}-${p.title}`}
                className="snap-start shrink-0 w-[82%] sm:w-[55%] bg-cloudPaper text-pineInk"
              >
                <img src={p.img} alt="" className="w-full aspect-[16/10] object-cover" loading="lazy" />
                <div className="p-5">
                  <p className="eyebrow text-umngotTeal">{p.place}</p>
                  <h3 className="font-display text-2xl font-semibold leading-tight mt-2">{p.title}</h3>
                  <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-sohraAmber mt-2">
                    {p.keywords}
                  </p>
                  <p className="text-sm text-pineMuted leading-relaxed mt-3">{p.sentence}</p>
                  {p.href ? (
                    <Link
                      href={p.href}
                      className="inline-flex items-center gap-2 text-sm font-bold text-umngotTealDark underline underline-offset-4 mt-4"
                    >
                      Read the guide
                    </Link>
                  ) : (
                    <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-sohraAmber mt-4">
                      {p.status}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
          <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-cloudPaper/45 mt-2">
            Swipe · {feeling.label}
          </p>
        </div>
      </div>

      {/* Curved edge into the next chapter, same story, next colour */}
      <svg
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-full h-[70px] pointer-events-none"
        viewBox="0 0 1440 70"
        preserveAspectRatio="none"
        fill="none"
      >
        <path d="M0 70 L0 38 C 240 4, 480 62, 720 34 C 960 6, 1200 58, 1440 30 L1440 70 Z" fill="#FBFBF9" />
      </svg>
    </section>
  );
}
