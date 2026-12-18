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
    title: 'Timing and closures',
    body: 'Sunday closures, Tuesday lake, Monday park, and the Shillong Peak question sources still disagree on. Daylight math first: winter sunset is about 4:30 PM.',
    href: '/shillong-december-events-notes#venues',
    linkLabel: 'See the venue summary',
  },
  {
    num: '03',
    title: 'Routes',
    body: 'One road down the hills, four elevations. Shillong to Sohra to Nongriat to Dawki, planned around the light, not around a wishlist.',
    href: '/#plan',
    linkLabel: 'See the route',
  },
  {
    num: '04',
    title: 'Cash',
    body: 'Carry cash in Rs 50, Rs 100, and Rs 200 notes. Small notes move faster than cards in the hills.',
    href: '/shillong-december-events-notes#cash',
    linkLabel: 'Read the cash notes',
  },
  {
    num: '05',
    title: 'Network',
    body: 'Signal drops in the valleys. Download what you need before you climb down, and tell someone your return time.',
    href: '/destinations/nongriat',
    linkLabel: 'Read the Nongriat guide',
  },
  {
    num: '06',
    title: 'Weather',
    body: 'Thin falls in winter, dry trails, leave early. The dry season is the best trail window, and the falls are threads, not thunder.',
    href: '/destinations/sohra',
    linkLabel: 'Read the Sohra guide',
  },
  {
    num: '07',
    title: 'Trail preparation',
    body: 'Steps down into a valley are easy to take and hard to climb back. Water, footwear that grips wet stone, and time to spare.',
    href: '/destinations/nongriat',
    linkLabel: 'Read the trail guide',
  },
];

function Arrow() {
  return (
    <svg width="16" height="12" viewBox="0 0 14 10" fill="none" aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1.5">
      <path d="M1 5h11M9 1l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// What travellers need to know: numbered editorial rows on deep forest,
// each one a real guide link, nothing decorative without a job.
export default function Practical() {
  return (
    <section id="practical" className="relative py-20 sm:py-32 pb-32 sm:pb-40 bg-deepForest text-cloudPaper scroll-mt-20 overflow-hidden">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#FBFBF9] to-transparent pointer-events-none" />
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <p data-reveal="rise" className="eyebrow text-cloudPaper/60">
              What travellers need to know
            </p>
            <h2
              data-reveal="rise"
              className="font-display font-semibold leading-[1.02] mt-4 text-[clamp(2.6rem,6vw,5.5rem)]"
            >
              The road is part
              <span className="italic font-medium"> of the journey.</span>
            </h2>
            <p data-reveal="rise" className="text-base sm:text-lg text-cloudPaper/75 leading-relaxed mt-6 max-w-measure">
              One road down the hills, one sunset at 4:30 PM, and a return that gets hard after
              dark. Planning in Meghalaya is planning the road, the light, and the way back.
            </p>
          </div>
          <figure className="lg:col-span-5">
            <div data-reveal="mask" className="overflow-hidden">
              <img
                src="/images/khasi-hills-road.webp"
                alt="Winding road through thick fog with a car and pines in the Khasi hills"
                width={1200}
                height={800}
                loading="lazy"
                className="w-full aspect-[3/2] object-cover"
              />
            </div>
            <figcaption className="font-mono text-[10px] tracking-wide text-cloudPaper/55 mt-3 leading-relaxed">
              KHASI HILLS ROAD · PHOTO: VIJAYAKUMARBLATHUR, WIKIMEDIA COMMONS (CC BY-SA 4.0)
            </figcaption>
          </figure>
        </div>

        <div className="mt-16 sm:mt-20 border-t border-cloudPaper/15">
          {CATEGORIES.map((c) => (
            <Link
              key={c.num}
              href={c.href}
              data-reveal="rise"
              className="group grid grid-cols-12 gap-x-6 gap-y-2 items-baseline border-b border-cloudPaper/15 py-7 sm:py-8 px-2 -mx-2 transition-colors hover:bg-cloudPaper/[0.04]"
            >
              <span className="col-span-2 sm:col-span-1 font-mono text-[12px] font-semibold tracking-[0.15em] text-sohraAmber">
                {c.num}
              </span>
              <span className="col-span-10 sm:col-span-4 font-display text-3xl sm:text-4xl font-semibold leading-tight transition-transform duration-500 ease-expoOut group-hover:translate-x-2">
                {c.title}
              </span>
              <span className="col-span-10 col-start-3 sm:col-span-5 sm:col-start-auto text-base text-cloudPaper/70 leading-relaxed">
                {c.body}
              </span>
              <span className="col-span-10 col-start-3 sm:col-span-2 sm:col-start-auto inline-flex items-center gap-2 text-sm font-bold text-cloudPaper underline underline-offset-4 decoration-cloudPaper/40 sm:justify-end">
                {c.linkLabel} <Arrow />
              </span>
            </Link>
          ))}
        </div>

        {/* Trail preparation feature */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center mt-20 sm:mt-28">
          <div className="md:col-span-7">
            <p data-reveal="rise" className="eyebrow text-cloudPaper/60">
              Trail preparation
            </p>
            <h3
              data-reveal="rise"
              className="font-display font-semibold leading-[1.05] mt-4 text-[clamp(2.2rem,4.5vw,4rem)]"
            >
              The climb back is the real work.
            </h3>
            <p data-reveal="rise" className="text-base sm:text-lg text-cloudPaper/75 leading-relaxed mt-5 max-w-measure">
              Steps down into a valley are easy to take and hard to climb back. Carry cash in
              small notes, water, and footwear that grips wet stone, and know the network drops
              in the valley before you go down.
            </p>
            <Link
              href="/destinations/nongriat"
              className="inline-flex items-center gap-2 text-base font-bold text-cloudPaper underline underline-offset-4 decoration-cloudPaper/40 hover:text-white mt-6"
            >
              Read the Nongriat guide <Arrow />
            </Link>
          </div>
          <figure className="md:col-span-5 md:pl-10">
            <div data-reveal="mask" className="overflow-hidden">
              <img
                src="/images/sohra-stairs.webp"
                alt="Mossy stone steps descending into a forested valley near Sohra"
                width={800}
                height={1067}
                loading="lazy"
                className="w-full aspect-[3/4] max-h-[560px] object-cover"
              />
            </div>
            <figcaption className="font-mono text-[10px] tracking-wide text-cloudPaper/55 mt-3 leading-relaxed">
              SOHRA VALLEY STEPS · PHOTO: JYOTI CHIRING, WIKIMEDIA COMMONS (CC BY 4.0)
            </figcaption>
          </figure>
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
