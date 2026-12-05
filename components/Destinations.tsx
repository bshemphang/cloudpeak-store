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
  large?: boolean;
};

const DESTINATIONS: Destination[] = [
  {
    name: 'Shillong',
    href: '/destinations/shillong',
    img: '/images/shillong-main.webp',
    imgAlt: 'Shillong city seen from Don Bosco Museum, houses spread across forested hills under a clear sky',
    imgWidth: 900,
    imgHeight: 675,
    credit: 'PHOTO: ANKAN, WIKIMEDIA COMMONS (CC BY-SA 4.0)',
    desc: 'The base for the hub: markets, shared cabs, Sunday closures, and night returns.',
    categories: 'Getting around · Knowing what is open',
    status: '1 live note',
    statusKind: 'live',
    large: true,
  },
  {
    name: 'Sohra',
    href: '/destinations/sohra',
    img: '/images/sohra-main.webp',
    imgAlt: 'Nohkalikai Falls plunging down a forested cliff into a blue pool near Sohra',
    imgWidth: 700,
    imgHeight: 525,
    credit: 'PHOTO: ANKAN, WIKIMEDIA COMMONS (CC BY-SA 4.0)',
    desc: 'Waterfall and root-bridge country. Thin falls in winter, dry trails, leave early.',
    categories: 'Routes · Trail preparation',
    status: 'Coming Dec 7',
    statusKind: 'coming',
  },
  {
    name: 'Dawki',
    href: '/destinations/dawki',
    img: '/images/dawki-boats.webp',
    imgAlt: 'Wooden boats moored on the clear green Umngot River at Dawki, with boats carrying passengers',
    imgWidth: 1000,
    imgHeight: 671,
    credit: 'PHOTO: MADHUMITA DAS, WIKIMEDIA COMMONS (CC BY-SA 4.0)',
    desc: 'Umngot river, clearest Nov to Feb, best light 10:30 AM to 1:30 PM.',
    categories: 'Routes · Cash and network',
    status: 'Coming Dec 7',
    statusKind: 'coming',
  },
  {
    name: 'Nongriat',
    href: '/destinations/nongriat',
    img: '/images/nongriat-main.webp',
    imgAlt: 'The Double Decker Living Root Bridge at Nongriat, two tiers of woven roots spanning a forest stream',
    imgWidth: 700,
    imgHeight: 466,
    credit: 'PHOTO: CHIRANJEEB BAUL, WIKIMEDIA COMMONS (CC BY-SA 4.0)',
    desc: 'Double Decker Living Root Bridge. A full day down and back up.',
    categories: 'Trail preparation · Routes',
    status: 'Coming Dec 7',
    statusKind: 'coming',
  },
  {
    name: 'Laitlum',
    href: '/destinations/laitlum',
    img: '/images/laitlum-main.webp',
    imgAlt: 'Layered green ridges and the deep valley seen from the Laitlum viewpoint',
    imgWidth: 1000,
    imgHeight: 750,
    credit: 'PHOTO: ANKAN, WIKIMEDIA COMMONS (CC BY-SA 4.0)',
    desc: 'Canyon ridge. No field check yet, everything pending a first visit.',
    categories: 'Routes · Trails',
    status: 'Not yet checked',
    statusKind: 'pending',
  },
];

const statusStyles: Record<Destination['statusKind'], string> = {
  live: 'bg-umngotTint text-umngotTealDark',
  coming: 'bg-sohraTint text-sohraAmber',
  pending: 'bg-mistSurface border border-stoneBorder text-pineMuted',
};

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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {DESTINATIONS.map((d) => (
            <Link
              key={d.href}
              href={d.href}
              className={`group block bg-mistSurface border border-stoneBorder rounded-xl overflow-hidden hover:border-umngotTeal transition-colors ${
                d.large ? 'md:col-span-2' : ''
              }`}
            >
              <div className={`photo-zoom overflow-hidden ${d.large ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}>
                <img
                  src={d.img}
                  alt={d.imgAlt}
                  width={d.imgWidth}
                  height={d.imgHeight}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-2xl font-semibold text-pineInk group-hover:text-umngotTeal transition-colors">
                    {d.name}
                  </h3>
                  <span className={`shrink-0 text-xs font-bold px-2.5 py-1 rounded ${statusStyles[d.statusKind]}`}>
                    {d.status}
                  </span>
                </div>
                <p className="text-base text-pineMuted leading-relaxed mt-2">{d.desc}</p>
                <p className="font-mono text-[11px] tracking-wide text-pineMuted mt-3">
                  {d.categories.toUpperCase()}
                </p>
                <p className="font-mono text-[10px] tracking-wide text-pineMuted/70 mt-3 leading-relaxed">
                  {d.credit}
                </p>
                <p className="text-sm font-bold text-umngotTeal mt-4 inline-flex items-center gap-1.5">
                  Open the guide
                  <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                    <path d="M1 5h11M9 1l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
