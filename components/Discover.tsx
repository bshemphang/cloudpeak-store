import Link from 'next/link';

type Place = {
  name: string;
  line: string;
  href?: string;
  status: string;
  img: string;
  alt: string;
  credit: string;
};

const dawki: Place = {
  name: 'Dawki',
  line: 'Where the river becomes the journey.',
  href: '/destinations/dawki',
  status: 'Guide live',
  img: '/media/destinations/umngot-river.webp',
  alt: 'Wooden boats on the clear Umngot River at Dawki',
  credit: 'Vikramjit Kakati, CC BY-SA 4.0',
};

const laitlum: Place = {
  name: 'Laitlum',
  line: 'The hills are the beginning.',
  href: '/destinations/laitlum',
  status: 'Guide live · Not yet checked',
  img: '/media/destinations/laitlum-panoramic.webp',
  alt: 'Layered ridges seen from the Laitlum viewpoint',
  credit: 'ANKAN, CC BY-SA 4.0',
};

const shillong: Place = {
  name: 'Shillong',
  line: 'Beyond the first impression.',
  href: '/destinations/shillong',
  status: 'Guide live',
  img: '/media/documentary/police-bazar-road.webp',
  alt: 'Police Bazar Road in Shillong with people and vehicles',
  credit: 'ANKAN, CC BY-SA 4.0',
};

const sohra: Place = {
  name: 'Sohra',
  line: 'Where the landscape changes.',
  href: '/destinations/sohra',
  status: 'Guide live',
  img: '/media/destinations/nohkalikai-falls.webp',
  alt: 'Nohkalikai Falls dropping into a green gorge near Sohra',
  credit: 'Rupak Sarkar, CC BY-SA 4.0',
};

const nongriat: Place = {
  name: 'Nongriat',
  line: 'Beautiful views have a way back down.',
  href: '/destinations/nongriat',
  status: 'Guide live',
  img: '/media/trails/living-root-bridge.webp',
  alt: 'A single tier living root bridge with stone steps',
  credit: 'Harsh25thakkar, CC BY-SA 4.0',
};

function PlaceFigure({
  place,
  className = '',
  imgClassName = '',
  titleClassName = 'text-[clamp(2.4rem,4.5vw,4.2rem)]',
}: {
  place: Place;
  className?: string;
  imgClassName?: string;
  titleClassName?: string;
}) {
  const inner = (
    <>
      <div data-reveal="mask" className="relative overflow-hidden bg-riverMist">
        <img
          src={place.img}
          alt={place.alt}
          loading="lazy"
          className={`w-full object-cover ${imgClassName}`}
        />
        <span className="absolute top-4 left-4 font-mono text-[10px] tracking-[0.18em] uppercase bg-deepForest/70 text-cloudPaper rounded-full px-3 py-1.5">
          {place.status}
        </span>
      </div>
      <div className="relative -mt-8 sm:-mt-12 pl-4 sm:pl-8">
        <h3
          data-reveal="rise"
          className={`font-display font-semibold leading-none text-pineInk ${titleClassName}`}
        >
          {place.name}
        </h3>
        <p data-reveal="rise" className="font-display italic text-lg sm:text-xl text-pineMuted mt-2">
          {place.line}
        </p>
        <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-pineMuted/70 mt-2">
          Photo: {place.credit}
        </p>
      </div>
    </>
  );

  if (!place.href) return <figure className={className}>{inner}</figure>;
  return (
    <figure className={className}>
      <Link href={place.href} className="group block" aria-label={`${place.name} guide`}>
        {inner}
      </Link>
    </figure>
  );
}

// Discover Meghalaya: an editorial composition, not a grid. Photographs at
// different scales, names overlapping the frame edge, honest status tags.
export default function Discover() {
  return (
    <section id="discover" className="relative bg-cloudPaper py-20 sm:py-32 overflow-hidden scroll-mt-20">
      <svg aria-hidden="true" className="hidden lg:block absolute top-0 left-[38%] w-[300px] h-[150px] pointer-events-none" viewBox="0 0 300 150" fill="none">
        <path data-thread d="M298 0 C 240 46, 150 78, 84 108 C 48 124, 22 138, 2 148" stroke="#0F6B5C" strokeOpacity="0.55" strokeWidth="1.5" strokeLinecap="round" pathLength={1} strokeDasharray={1} />
      </svg>
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p data-reveal="rise" className="eyebrow text-umngotTeal">
              Discover Meghalaya
            </p>
            <h2
              data-reveal="rise"
              className="font-display font-semibold leading-[1.02] text-pineInk mt-4 text-[clamp(2.6rem,6vw,5.5rem)] max-w-3xl"
            >
              Five places, checked
              <span className="italic font-medium"> like a local would.</span>
            </h2>
          </div>
          <p data-reveal="rise" className="text-base sm:text-lg text-pineMuted leading-relaxed max-w-md">
            Every guide says what was verified, what a listed source claims, and what is still
            uncertain. Start with the river.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-16 lg:gap-y-8 mt-16 sm:mt-24">
          <PlaceFigure
            place={dawki}
            className="lg:col-span-7"
            imgClassName="aspect-[4/3] lg:aspect-[16/11]"
          />
          <div className="lg:col-span-5 flex flex-col gap-16 lg:gap-10 lg:pt-32">
            <PlaceFigure
              place={laitlum}
              imgClassName="aspect-[16/7]"
              titleClassName="text-[clamp(2.2rem,3.6vw,3.4rem)]"
            />
            <PlaceFigure
              place={shillong}
              className="lg:ml-16"
              imgClassName="aspect-[3/4] max-h-[560px]"
              titleClassName="text-[clamp(2.2rem,3.6vw,3.4rem)]"
            />
          </div>

          <PlaceFigure
            place={sohra}
            className="lg:col-span-5 lg:-mt-10"
            imgClassName="aspect-[4/3]"
            titleClassName="text-[clamp(2.2rem,3.6vw,3.4rem)]"
          />
          <PlaceFigure
            place={nongriat}
            className="lg:col-span-7 lg:mt-24"
            imgClassName="aspect-[16/10]"
          />
        </div>

        <div
          data-reveal="rise"
          className="mt-20 sm:mt-28 border-t border-stoneBorder pt-8 flex flex-col sm:flex-row sm:items-baseline gap-x-10 gap-y-3"
        >
          <p className="eyebrow text-pineMuted shrink-0">Notes in progress</p>
          <p className="font-display text-2xl sm:text-3xl text-pineInk">
            Mawphlang <span className="text-pineMuted italic text-xl sm:text-2xl">the sacred forest, checking soon.</span>
          </p>
          <p className="font-display text-2xl sm:text-3xl text-pineInk">
            Shnongpdeng <span className="text-pineMuted italic text-xl sm:text-2xl">downstream of Dawki, checking soon.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
