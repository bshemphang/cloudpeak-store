import Link from 'next/link';

const CATEGORIES = [
  {
    num: '01',
    title: 'Transport',
    body: 'Shared cabs, walkable cores, and the night return problem. What moves, what thins out after 8 PM, and what to pre-arrange.',
    href: '/shillong-december-events-notes',
    linkLabel: 'Read the transport notes',
  },
  {
    num: '02',
    title: 'Timing',
    body: 'Daylight math, the 4:30 PM sunset, and one road down the hills. Routes are planned around the light, not around a wishlist.',
    href: '/#plan',
    linkLabel: 'See the trail line',
  },
  {
    num: '03',
    title: 'Cash and network',
    body: 'Cash, water, footwear, and network gaps before you climb down into a valley. The climb back is the real work.',
    href: '/destinations/nongriat',
    linkLabel: 'Read the Nongriat guide',
  },
  {
    num: '04',
    title: 'Weather and trails',
    body: 'Thin falls in winter, dry trails, leave early. The dry season is the best window for the trails, and the falls are threads, not thunder.',
    href: '/destinations/sohra',
    linkLabel: 'Read the Sohra guide',
  },
];

function Arrow() {
  return (
    <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
      <path d="M1 5h11M9 1l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Practical() {
  return (
    <section id="practical" className="py-16 sm:py-24 bg-deepForest text-cloudPaper scroll-mt-20">
      <div className="max-w-wide mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <figure className="lg:col-span-7 relative">
            <div className="photo-zoom overflow-hidden">
              <img
                src="/images/khasi-hills-road.webp"
                alt="Winding road through thick fog with a car and pines in the Khasi hills"
                width={1200}
                height={800}
                loading="lazy"
                className="w-full aspect-[3/2] object-cover"
              />
            </div>
            <figcaption className="font-mono text-[10px] tracking-wide text-cloudPaper/60 mt-3 leading-relaxed">
              LOC: KHASI HILLS ROAD · PHOTO: VIJAYAKUMARBLATHUR, WIKIMEDIA COMMONS (CC BY-SA 4.0)
            </figcaption>
          </figure>
          <div className="lg:col-span-5">
            <p className="eyebrow text-cloudPaper/60 mb-3">Practical travel discovery</p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold leading-tight">
              The road is part of the journey.
            </h2>
            <p className="text-base sm:text-lg text-cloudPaper/80 leading-relaxed mt-4">
              One road down the hills, one sunset at 4:30 PM, and a return that gets hard after
              dark. Planning in Meghalaya is planning the road, the light, and the way back.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 mt-14 border-t border-cloudPaper/15 pt-10">
          {CATEGORIES.map((c) => (
            <div key={c.num} className="group">
              <p className="font-mono text-[12px] font-semibold tracking-[0.15em] text-sohraAmber">
                {c.num}
              </p>
              <h3 className="font-display text-2xl font-semibold mt-3">{c.title}</h3>
              <p className="text-base text-cloudPaper/75 leading-relaxed mt-2">{c.body}</p>
              <Link
                href={c.href}
                className="text-sm font-bold text-cloudPaper hover:text-white inline-flex items-center gap-1.5 mt-4 underline underline-offset-4 decoration-cloudPaper/40"
              >
                {c.linkLabel} <Arrow />
              </Link>
            </div>
          ))}
        </div>

        <p className="text-sm text-cloudPaper/70 leading-relaxed mt-10">
          Sunday closures, Tuesday lake, Monday park, and the Shillong Peak question that sources
          still disagree on:{' '}
          <Link href="/shillong-december-events-notes#venues" className="font-semibold text-cloudPaper underline underline-offset-4 hover:text-white">
            see the venue summary
          </Link>
          .
        </p>

        {/* Second photographic feature: trail preparation */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center mt-16 sm:mt-20">
          <figure className="md:col-span-5 relative md:order-2">
            <div className="photo-zoom overflow-hidden">
              <img
                src="/images/sohra-stairs.webp"
                alt="Mossy stone steps descending into a forested valley near Sohra"
                width={800}
                height={1067}
                loading="lazy"
                className="w-full aspect-[3/4] object-cover"
              />
            </div>
            <figcaption className="font-mono text-[10px] tracking-wide text-cloudPaper/60 mt-3 leading-relaxed">
              LOC: SOHRA VALLEY STEPS · PHOTO: JYOTI CHIRING, WIKIMEDIA COMMONS (CC BY 4.0)
            </figcaption>
          </figure>
          <div className="md:col-span-7 md:order-1">
            <p className="eyebrow text-cloudPaper/60 mb-3">Trail preparation</p>
            <h3 className="font-display text-3xl sm:text-4xl font-semibold leading-tight">
              The climb back is the real work.
            </h3>
            <p className="text-base sm:text-lg text-cloudPaper/80 leading-relaxed mt-4 max-w-measure">
              Steps down into a valley are easy to take and hard to climb back. Carry cash in
              small notes, water, and footwear that grips wet stone, and know the network drops
              in the valley before you go down.
            </p>
            <Link
              href="/destinations/nongriat"
              className="inline-flex items-center gap-2 text-sm font-bold text-cloudPaper hover:text-white underline underline-offset-4 decoration-cloudPaper/40 mt-5"
            >
              Read the Nongriat guide <Arrow />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
