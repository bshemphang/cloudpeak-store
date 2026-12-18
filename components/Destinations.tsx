import Link from 'next/link';

type Destination = {
  name: string;
  href: string;
  img: string;
  imgAlt: string;
  imgWidth: number;
  imgHeight: number;
  credit: string;
  desc: string;
  categories: string;
  status: string;
  statusKind: 'live' | 'coming' | 'pending';
};

const SHILLONG: Destination = {
  name: 'Shillong',
  href: '/destinations/shillong',
  img: '/images/shillong-peak-panorama.webp',
  imgAlt: 'The whole of Shillong seen from Shillong Peak under dramatic clouds',
  imgWidth: 1200,
  imgHeight: 800,
  credit: 'PHOTO: DEBANUTOSH, WIKIMEDIA COMMONS (CC0)',
  desc: 'The base for the hub: markets, shared cabs, Sunday closures, and night returns. Everything on this site is checked from Police Bazar outward.',
  categories: 'Getting around · Knowing what is open',
  status: '1 live note',
  statusKind: 'live',
};

const FEATURES: Destination[] = [
  {
    name: 'Sohra',
    href: '/destinations/sohra',
    img: '/images/sohra-plains-view.webp',
    imgAlt: 'Southward view from the Cherrapunji escarpment over the Bangladesh plains',
    imgWidth: 1200,
    imgHeight: 1200,
    credit: 'PHOTO: NOMRATASAHA, WIKIMEDIA COMMONS (CC BY-SA 4.0)',
    desc: 'Waterfall and root-bridge country. Thin falls in winter, dry trails, leave early.',
    categories: 'Routes · Trail preparation',
    status: 'Coming Dec 7',
    statusKind: 'coming',
  },
  {
    name: 'Dawki',
    href: '/destinations/dawki',
    img: '/images/dawki-bridge.webp',
    imgAlt: 'Suspension bridge over the clear green Umngot River at Dawki',
    imgWidth: 1200,
    imgHeight: 900,
    credit: 'PHOTO: ANKAN, WIKIMEDIA COMMONS (CC BY-SA 4.0)',
    desc: 'Umngot river, clearest Nov to Feb, best light 10:30 AM to 1:30 PM.',
    categories: 'Routes · Cash and network',
    status: 'Coming Dec 7',
    statusKind: 'coming',
  },
];

const SPLITS: Destination[] = [
  {
    name: 'Nongriat',
    href: '/destinations/nongriat',
    img: '/images/nongriat-bridge-2.webp',
    imgAlt: 'Front view of both tiers of the Double Decker Living Root Bridge at Nongriat',
    imgWidth: 1200,
    imgHeight: 540,
    credit: 'PHOTO: GANESH MOHAN T, WIKIMEDIA COMMONS (CC BY-SA 4.0)',
    desc: 'Double Decker Living Root Bridge. A full day down and back up, and the climb back is the real work.',
    categories: 'Trail preparation · Routes',
    status: 'Coming Dec 7',
    statusKind: 'coming',
  },
  {
    name: 'Laitlum',
    href: '/destinations/laitlum',
    img: '/images/laitlum-panorama.webp',
    imgAlt: 'Wide canyon panorama from the Laitlum viewpoint, visitors at the ridge',
    imgWidth: 1800,
    imgHeight: 656,
    credit: 'PHOTO: JYOTIPN, WIKIMEDIA COMMONS (CC BY-SA 4.0)',
    desc: 'Canyon ridge. No field check yet, everything pending a first visit.',
    categories: 'Routes · Trails',
    status: 'Not yet checked',
    statusKind: 'pending',
  },
];

const statusStyles: Record<Destination['statusKind'], string> = {
  live: 'bg-umngotTint text-umngotTealDark',
  coming: 'bg-sohraTint text-sohraAmber',
  pending: 'bg-cloudPaper/90 text-pineMuted',
};

function Arrow() {
  return (
    <svg width="16" height="12" viewBox="0 0 14 10" fill="none" aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
      <path d="M1 5h11M9 1l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Destinations() {
  return (
    <section id="destinations" className="py-16 sm:py-24 bg-cloudPaper scroll-mt-20">
      <div className="max-w-wide mx-auto px-4 sm:px-6">
        <p className="eyebrow text-umngotTeal mb-3">Where are you heading?</p>
        <h2 className="h-section text-pineInk max-w-3xl">
          Five places, checked one at a time.
        </h2>
        <p className="text-base sm:text-lg text-pineMuted leading-relaxed mt-4 max-w-measure">
          Each destination has its own guide. A place only gets a guide once something about it
          has actually been checked, so Laitlum stays listed as pending, not covered.
        </p>

        {/* Featured Shillong: large photograph, editorial text alongside */}
        <Link href={SHILLONG.href} className="group grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 mt-12 items-end">
          <figure className="lg:col-span-8 relative">
            <div className="photo-zoom overflow-hidden">
              <img
                src={SHILLONG.img}
                alt={SHILLONG.imgAlt}
                width={SHILLONG.imgWidth}
                height={SHILLONG.imgHeight}
                loading="lazy"
                className="w-full aspect-[3/2] object-cover"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deepForest/85 via-deepForest/30 to-transparent px-5 sm:px-7 pt-16 pb-5">
              <div className="flex items-end justify-between gap-4">
                <h3 className="font-display text-4xl sm:text-5xl font-semibold text-cloudPaper leading-none">
                  {SHILLONG.name}
                </h3>
                <span className={`shrink-0 text-xs font-bold px-2.5 py-1 rounded ${statusStyles[SHILLONG.statusKind]}`}>
                  {SHILLONG.status}
                </span>
              </div>
            </div>
          </figure>
          <div className="lg:col-span-4 lg:pb-1">
            <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-umngotTeal font-semibold">
              The base · East Khasi Hills
            </p>
            <p className="text-lg text-pineMuted leading-relaxed mt-3">{SHILLONG.desc}</p>
            <p className="font-mono text-[11px] tracking-wide text-pineMuted mt-4">
              {SHILLONG.categories.toUpperCase()}
            </p>
            <p className="text-sm font-bold text-umngotTeal mt-5 inline-flex items-center gap-2">
              Open the guide <Arrow />
            </p>
            <p className="font-mono text-[10px] tracking-wide text-pineMuted/70 mt-5 leading-relaxed">
              {SHILLONG.credit}
            </p>
          </div>
        </Link>

        {/* Two photographic features, no card shells */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 mt-14 sm:mt-20">
          {FEATURES.map((d) => (
            <Link key={d.href} href={d.href} className="group block">
              <figure className="relative">
                <div className="photo-zoom overflow-hidden">
                  <img
                    src={d.img}
                    alt={d.imgAlt}
                    width={d.imgWidth}
                    height={d.imgHeight}
                    loading="lazy"
                    className="w-full aspect-[4/3] object-cover"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deepForest/85 via-deepForest/30 to-transparent px-5 pt-14 pb-4">
                  <div className="flex items-end justify-between gap-4">
                    <h3 className="font-display text-3xl sm:text-4xl font-semibold text-cloudPaper leading-none">
                      {d.name}
                    </h3>
                    <span className={`shrink-0 text-xs font-bold px-2.5 py-1 rounded ${statusStyles[d.statusKind]}`}>
                      {d.status}
                    </span>
                  </div>
                </div>
              </figure>
              <p className="text-base text-pineMuted leading-relaxed mt-4 max-w-measure">{d.desc}</p>
              <p className="font-mono text-[11px] tracking-wide text-pineMuted mt-3">
                {d.categories.toUpperCase()}
              </p>
              <p className="text-sm font-bold text-umngotTeal mt-3 inline-flex items-center gap-2">
                Open the guide <Arrow />
              </p>
              <p className="font-mono text-[10px] tracking-wide text-pineMuted/70 mt-3 leading-relaxed">
                {d.credit}
              </p>
            </Link>
          ))}
        </div>

        {/* Two alternating horizontal splits */}
        <div className="mt-14 sm:mt-20 space-y-14 sm:space-y-20">
          {SPLITS.map((d, i) => (
            <Link
              key={d.href}
              href={d.href}
              className={`group grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10 items-center ${
                i % 2 === 1 ? '' : ''
              }`}
            >
              <figure className={`relative ${i % 2 === 1 ? 'md:order-2' : ''}`}>
                <div className="photo-zoom overflow-hidden">
                  <img
                    src={d.img}
                    alt={d.imgAlt}
                    width={d.imgWidth}
                    height={d.imgHeight}
                    loading="lazy"
                    className="w-full aspect-[16/9] object-cover"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deepForest/85 via-deepForest/30 to-transparent px-5 pt-12 pb-4">
                  <div className="flex items-end justify-between gap-4">
                    <h3 className="font-display text-3xl sm:text-4xl font-semibold text-cloudPaper leading-none">
                      {d.name}
                    </h3>
                    <span className={`shrink-0 text-xs font-bold px-2.5 py-1 rounded ${statusStyles[d.statusKind]}`}>
                      {d.status}
                    </span>
                  </div>
                </div>
              </figure>
              <div className={i % 2 === 1 ? 'md:order-1' : ''}>
                <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-umngotTeal font-semibold">
                  {i === 0 ? 'Valley below Sohra' : 'Canyon ridge · East of Shillong'}
                </p>
                <p className="text-lg text-pineMuted leading-relaxed mt-3">{d.desc}</p>
                <p className="font-mono text-[11px] tracking-wide text-pineMuted mt-4">
                  {d.categories.toUpperCase()}
                </p>
                <p className="text-sm font-bold text-umngotTeal mt-5 inline-flex items-center gap-2">
                  Open the guide <Arrow />
                </p>
                <p className="font-mono text-[10px] tracking-wide text-pineMuted/70 mt-5 leading-relaxed">
                  {d.credit}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
