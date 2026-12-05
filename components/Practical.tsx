import Link from 'next/link';

const FEATURES = [
  {
    num: '01',
    title: 'Getting around',
    body: 'Shared cabs, walkable cores, and the night return problem. What moves, what thins out after 8 PM, and what to pre-arrange.',
    href: '/shillong-december-events-notes',
    linkLabel: 'Read the transport notes',
  },
  {
    num: '02',
    title: 'Knowing what is open',
    body: 'Sunday closures, Tuesday lake, Monday park, and the Shillong Peak question that sources still disagree on.',
    href: '/shillong-december-events-notes#venues',
    linkLabel: 'See the venue summary',
  },
  {
    num: '03',
    title: 'Planning realistic routes',
    body: 'Daylight math, the 4:30 PM sunset, and one road down the hills. Routes are planned around the light, not around a wishlist.',
    href: '/#plan',
    linkLabel: 'See the trail line',
  },
  {
    num: '04',
    title: 'Preparing for trails',
    body: 'Cash, water, footwear, and network gaps before you climb down into a valley. The climb back is the real work.',
    href: '/destinations/nongriat',
    linkLabel: 'Read the Nongriat guide',
  },
];

export default function Practical() {
  return (
    <section id="practical" className="py-16 sm:py-24 bg-mistSurface border-y border-stoneBorder scroll-mt-20">
      <div className="max-w-wide mx-auto px-4 sm:px-6">
        <p className="eyebrow text-umngotTeal mb-3">Practical travel discovery</p>
        <h2 className="h-section text-pineInk max-w-3xl">
          The details that change a trip.
        </h2>
        <p className="text-base sm:text-lg text-pineMuted leading-relaxed mt-4 max-w-measure">
          Four questions decide whether a day works in Meghalaya. Every one links to information
          that exists on this site today, not to a page that will exist someday.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {FEATURES.map((f) => (
            <article key={f.num} className="bg-cloudPaper border border-stoneBorder rounded-xl p-6 flex flex-col">
              <p className="font-mono text-[12px] font-semibold tracking-[0.15em] text-sohraAmber">
                {f.num}
              </p>
              <h3 className="font-display text-xl font-semibold text-pineInk mt-3">{f.title}</h3>
              <p className="text-base text-pineMuted leading-relaxed mt-2 flex-1">{f.body}</p>
              <Link
                href={f.href}
                className="text-sm font-bold text-umngotTeal hover:text-umngotTealDark inline-flex items-center gap-1.5 mt-5"
              >
                {f.linkLabel}
                <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
                  <path d="M1 5h11M9 1l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
