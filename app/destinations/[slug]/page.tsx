import Link from 'next/link';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ChapterVideo } from '../../../components/ChapterBits';
import ArticleProgress from '../../../components/ArticleProgress';

type Photo = {
  img: string;
  alt: string;
  width: number;
  height: number;
  credit: string;
  caption: string;
};

type Film = {
  mp4: string;
  webm: string;
  label: string;
  credit: React.ReactNode;
};

type PlanningItem = {
  label: string;
  text: string;
};

type Destination = {
  slug: string;
  name: string;
  region: string;
  hero: Photo;
  status: string;
  statusKind: 'live' | 'coming' | 'pending';
  lastChecked: string;
  intro: string;
  overview: string[];
  expect: string;
  experience: Photo[];
  film?: Film;
  planning: PlanningItem[];
  categories: string[];
  relatedLive: { label: string; href: string } | null;
  coming: string | null;
  notChecked: string[];
};

const DESTINATIONS: Record<string, Destination> = {
  shillong: {
    slug: 'shillong',
    name: 'Shillong',
    region: 'East Khasi Hills',
    hero: {
      img: '/images/shillong-city-2.webp',
      alt: 'Shillong city at sunset, houses spread across the hills',
      width: 1200,
      height: 554,
      credit: 'PHOTO: NARAYANRAI011, WIKIMEDIA COMMONS (CC BY-SA 4.0)',
      caption: 'Shillong at sunset, from the hills above the city.',
    },
    status: '1 live note',
    statusKind: 'live',
    lastChecked: 'Dec 4, 2026',
    intro: 'The base for the hub, at about 1,496 m around Police Bazar.',
    overview: [
      'Shillong is the base for the hub, at about 1,496 m around Police Bazar. Markets, shared cabs, and Sunday closures are all planned from this corner outward.',
      'Winter Tales runs Dec 17 to 19, 2026 at Ward’s Lake, under 1 km from Police Bazar, with entry at Rs 300 a day, children under 10 free, and a government photo ID asked at the gate. Walk in, because parking around Police Bazar is tight and the roads jam easily after 3 PM.',
    ],
    expect:
      'A small hill city where the practical questions are transport, closures, and night returns. Dec 12 brings two evening events, at Polo Grounds and at LARITI in Mawdiangdiang, about 7 to 9 km out. Both are listed in event coverage but not confirmed against official listings, so they are marked verifying, and the risk on Dec 12 is the return after 10 PM, not getting there. Winter sunset is about 4:30 PM, and the temperature drops fast after it, so carry a warm layer and cash in Rs 50, Rs 100, and Rs 200 notes.',
    experience: [
      {
        img: '/media/documentary/police-bazar-road.webp',
        alt: 'Police Bazar Road in Shillong on a clear morning, shops and signs on both sides, people walking down the street',
        width: 1600,
        height: 2134,
        credit: 'PHOTO: ANKAN, WIKIMEDIA COMMONS (CC BY-SA 4.0)',
        caption: 'Police Bazar Road in the morning.',
      },
      {
        img: '/images/wards-lake-winter.webp',
        alt: 'White footbridge over Ward’s Lake in Shillong',
        width: 790,
        height: 523,
        credit: 'PHOTO: P.VARUN TEJA, WIKIMEDIA COMMONS (CC BY-SA 4.0)',
        caption: 'Ward’s Lake, venue for Winter Tales Dec 17 to 19.',
      },
      {
        img: '/media/documentary/shillong-night.webp',
        alt: 'Shillong at night, house lights spread across dark hills',
        width: 1600,
        height: 902,
        credit: 'PHOTO: PRABHAT114, WIKIMEDIA COMMONS (CC BY-SA 4.0)',
        caption: 'Shillong after dark.',
      },
    ],
    planning: [
      { label: 'Getting there', text: 'Walk in from Police Bazar, under 1 km. Parking around Police Bazar is tight and the roads jam easily after 3 PM.' },
      { label: 'Time to allow', text: 'Winter Tales runs Dec 17 to 19. Dec 12 brings two evening events. Winter sunset is about 4:30 PM.' },
      { label: 'What to carry', text: 'A warm layer for after 4:30 PM, cash in Rs 50, Rs 100, and Rs 200 notes, and a government photo ID with your e-ticket.' },
      { label: 'What to check', text: 'Ward’s Lake gate signboard hours, pending the walk. Post-8 PM shared-cab cutoffs. The Shillong Peak closed day is conflicting, so it is never stated as fact here.' },
      { label: 'Transport', text: 'Shared cabs thin out after about 8 PM as a local pattern, not a timetable.' },
    ],
    categories: ['Getting around', 'Knowing what is open', 'Planning realistic routes', 'Cash and network'],
    relatedLive: { label: 'December Events Notes', href: '/shillong-december-events-notes' },
    coming: 'Sunday Open Audit, in preparation.',
    notChecked: [
      'Ward’s Lake gate signboard hours, pending the walk.',
      'Post-8 PM shared-cab cutoffs from Police Bazar toward Polo and Mawdiangdiang.',
      'Shillong Peak closed day: Wednesday per most sources, Sunday per one source, so it is never stated as fact here.',
      'Whether commercial private two-wheeler rental is actually banned. Reported banned, but Tour Meghalaya sells scooty rental at Rs 840 a day, so this is conflicting.',
      'Which places in Laitumkhrah and Police Bazar are actually open on Sundays.',
    ],
  },
  sohra: {
    slug: 'sohra',
    name: 'Sohra',
    region: 'East Khasi Hills',
    hero: {
      img: '/media/destinations/nohkalikai-falls.webp',
      alt: 'Nohkalikai Falls plunging down a forested cliff into a pool, mist over the gorge',
      width: 1600,
      height: 1066,
      credit: 'PHOTO: RUPAK SARKAR, WIKIMEDIA COMMONS (CC BY-SA 4.0)',
      caption: 'Nohkalikai Falls, thin in winter, not monsoon thunder.',
    },
    status: 'Guide live',
    statusKind: 'live',
    lastChecked: 'Not yet field checked',
    intro: 'Waterfall and root-bridge country, on the southern edge of the Khasi plateau.',
    overview: [
      'Sohra sits on the southern edge of the Khasi plateau at about 1,484 m. It is the waterfall and root-bridge country of the hub.',
      'In winter the trade is clear views and dry trails against thin waterfalls. Multiple independent travel guides agree the rain-fed falls shrink to thin threads from December to February, while the dry season is the best window for the trails. That seasonal pattern is cross-checked from published guides, not field checked.',
    ],
    expect:
      'Leave early. The winter sunset is about 4:30 PM, and the climb back from the valley is the real work. Expect thin falls in winter, not monsoon thunder.',
    experience: [
      {
        img: '/images/sohra-main.webp',
        alt: 'Nohkalikai Falls plunging down a forested cliff into a blue pool near Sohra',
        width: 700,
        height: 525,
        credit: 'PHOTO: ANKAN, WIKIMEDIA COMMONS (CC BY-SA 4.0)',
        caption: 'Nohkalikai Falls, thin in winter, not monsoon thunder.',
      },
      {
        img: '/images/sohra-stairs.webp',
        alt: 'Mossy stone steps descending into a forested valley near Sohra',
        width: 800,
        height: 1067,
        credit: 'PHOTO: JYOTI CHIRING, WIKIMEDIA COMMONS (CC BY 4.0)',
        caption: 'Mossy steps down into a forested valley.',
      },
    ],
    planning: [
      { label: 'Getting there', text: 'Sohra sits on the southern edge of the Khasi plateau at about 1,484 m.' },
      { label: 'Time to allow', text: 'Leave early. The winter sunset is about 4:30 PM, and the climb back from the valley is the real work.' },
      { label: 'What to carry', text: 'Cash, water, and footwear for wet stone. The dry season is the best trail window.' },
      { label: 'What to check', text: 'Waterfall flow on any given day, road and trail conditions, entry fees and timings at any single fall.' },
      { label: 'Transport', text: 'Return transport is not verified. No fare is guessed here.' },
    ],
    categories: ['Planning realistic routes', 'Preparing for trails', 'Getting around', 'Knowing what is open'],
    relatedLive: null,
    coming: 'Winter Sohra, Dawki and Nongriat Timing Math, in preparation.',
    notChecked: [
      'Waterfall flow on any given day.',
      'Road and trail conditions.',
      'Whether a local guide is required on any trail. This was reported in earlier research and is not verified.',
      'Entry fees and timings at any single fall.',
      'Transport fares. No fare is guessed here.',
    ],
  },
  dawki: {
    slug: 'dawki',
    name: 'Dawki',
    region: 'West Jaintia Hills',
    hero: {
      img: '/media/destinations/umngot-river.webp',
      alt: 'A wooden boat with three people on the clear green Umngot River at Dawki, a suspension bridge spanning the forested gorge behind',
      width: 1600,
      height: 1066,
      credit: 'PHOTO: VIKRAMJIT KAKATI, WIKIMEDIA COMMONS (CC BY-SA 4.0)',
      caption: 'The Umngot at Dawki, clearest November to February.',
    },
    status: 'Guide live',
    statusKind: 'live',
    lastChecked: 'Not yet field checked',
    intro: 'Clear winter water on the Umngot, near the Bangladesh border.',
    overview: [
      'Dawki sits low, at about 100 m, on the Umngot river near the Bangladesh border. The river runs clearest November to February, with the best light from 10:30 AM to 1:30 PM.',
      'Boats are priced per boat for up to 4 to 5 people, at a reported figure of about Rs 500 to 800. That figure comes from a planning blueprint and is not locally verified, so it is marked reported, not verified.',
    ],
    expect:
      'Clear winter water and a small riverside settlement, not a resort town. Plan around the light window and the daylight left for the return, and carry cash in small notes.',
    experience: [
      {
        img: '/images/dawki-boats-aerial.webp',
        alt: 'Colourful boats seen from above on the emerald Umngot River at Dawki',
        width: 1200,
        height: 830,
        credit: 'PHOTO: JYOTISHKARDEY, WIKIMEDIA COMMONS (CC BY-SA 4.0)',
        caption: 'Boats on the Umngot, seen from above.',
      },
      {
        img: '/images/dawki-umngot-hero.webp',
        alt: 'Clear water of the Umngot River at Dawki over smooth stones, forested bank and tents',
        width: 800,
        height: 600,
        credit: 'PHOTO: ANKAN, WIKIMEDIA COMMONS (CC BY-SA 4.0)',
        caption: 'Clear winter water over smooth stones.',
      },
      {
        img: '/images/dawki-boats.webp',
        alt: 'Wooden boats moored on the clear green Umngot River at Dawki, with boats carrying passengers',
        width: 1000,
        height: 671,
        credit: 'PHOTO: MADHUMITA DAS, WIKIMEDIA COMMONS (CC BY-SA 4.0)',
        caption: 'Wooden boats moored on the clear green river.',
      },
    ],
    film: {
      mp4: '/media/video/dawki-boating.mp4',
      webm: '/media/video/dawki-boating.webm',
      label: 'Boating at Dawki',
      credit: (
        <>
          Sunitasaikia via{' '}
          <a href="https://commons.wikimedia.org/wiki/File:Boating_@_Dawki,_Shillong.webm" target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-umngotTeal">
            Wikimedia Commons
          </a>{' '}
          (CC BY 4.0). Rescaled to 960x540, no audio. Boat-level footage of the Umngot gorge, Dawki only.
        </>
      ),
    },
    planning: [
      { label: 'Getting there', text: 'Dawki sits low, at about 100 m, on the Umngot river near the Bangladesh border.' },
      { label: 'Time to allow', text: 'Best light 10:30 AM to 1:30 PM. Plan around the light window and the daylight left for the return.' },
      { label: 'What to carry', text: 'Cash in small notes. Signal is reported to drop in the deeper Dawki and Shnongpdeng areas, not yet checked.' },
      { label: 'What to check', text: 'Actual boat price on the day. The Rs 500 to 800 figure is reported, not verified. Boat availability, road conditions, entry or parking charges.' },
      { label: 'Transport', text: 'Boats are priced per boat for up to 4 to 5 people, at a reported figure of about Rs 500 to 800.' },
    ],
    categories: ['Planning realistic routes', 'Getting around', 'Cash and network'],
    relatedLive: null,
    coming: 'Winter Sohra, Dawki and Nongriat Timing Math, in preparation.',
    notChecked: [
      'Actual boat price on the day. The Rs 500 to 800 figure is reported, not verified.',
      'Boat availability and commission practices at the ghat.',
      'Road conditions.',
      'Network coverage in Dawki and Shnongpdeng.',
      'Entry or parking charges.',
    ],
  },
  nongriat: {
    slug: 'nongriat',
    name: 'Nongriat',
    region: 'East Khasi Hills',
    hero: {
      img: '/images/nongriat-main.webp',
      alt: 'The Double Decker Living Root Bridge at Nongriat, two tiers of woven roots spanning a forest stream',
      width: 700,
      height: 466,
      credit: 'PHOTO: CHIRANJEEB BAUL, WIKIMEDIA COMMONS (CC BY-SA 4.0)',
      caption: 'The Double Decker Living Root Bridge, two tiers of woven roots.',
    },
    status: 'Guide live',
    statusKind: 'live',
    lastChecked: 'Not yet field checked',
    intro: 'The valley village below Sohra, home of the Double Decker Living Root Bridge.',
    overview: [
      'Nongriat is the valley village below Sohra, home of the Double Decker Living Root Bridge. The visit is a walk down into the valley and a climb back out, so it is a full-day commitment in winter daylight.',
      'The Double Decker Root Bridge is closed to day visitors on Sundays.',
    ],
    expect:
      'Forest trails, water crossings, and a steep return climb. Leave early, because the winter sunset is about 4:30 PM and the climb back is the real work.',
    experience: [
      {
        img: '/images/nongriat-bridge-2.webp',
        alt: 'Front view of both tiers of the Double Decker Living Root Bridge at Nongriat',
        width: 1200,
        height: 540,
        credit: 'PHOTO: GANESH MOHAN T, WIKIMEDIA COMMONS (CC BY-SA 4.0)',
        caption: 'Both tiers of the Double Decker, seen from the front.',
      },
      {
        img: '/images/umkar-root-bridge.webp',
        alt: 'Sunbeams over the Umkar living root bridge near Shillong',
        width: 800,
        height: 1200,
        credit: 'PHOTO: WANN MAJAW, WIKIMEDIA COMMONS (CC0)',
        caption: 'A different living root bridge, the Umkar bridge near Shillong, not Nongriat.',
      },
      {
        img: '/media/trails/living-root-bridge.webp',
        alt: 'A living root bridge of woven tree roots with stone steps leading up through forest, a woman in a sari standing at the side',
        width: 1600,
        height: 1066,
        credit: 'PHOTO: HARSH25THAKKAR, WIKIMEDIA COMMONS (CC BY-SA 4.0)',
        caption: 'A living root bridge on the trail to Nongriat. A single-tier bridge, not the Double Decker.',
      },
    ],
    planning: [
      { label: 'Getting there', text: 'The visit is a walk down into the valley and a climb back out, a full-day commitment in winter daylight.' },
      { label: 'Time to allow', text: 'Leave early. The winter sunset is about 4:30 PM and the climb back is the real work.' },
      { label: 'What to carry', text: 'Cash, water, and footwear that grips wet stone. Signal is reported to drop in the valley, not yet checked.' },
      { label: 'What to check', text: 'Trail conditions on the day, whether a local guide is required, how the Sunday closure is enforced, entry fees.' },
      { label: 'Transport', text: 'The Double Decker Root Bridge is closed to day visitors on Sundays.' },
    ],
    categories: ['Preparing for trails', 'Planning realistic routes', 'Getting around', 'Cash and network'],
    relatedLive: null,
    coming: 'Winter Sohra, Dawki and Nongriat Timing Math, and Cash and Zero-Network Realities, both in preparation.',
    notChecked: [
      'Trail conditions on the day.',
      'Whether a local guide is required.',
      'How the Sunday closure is enforced.',
      'Entry fees.',
      'Network coverage in the valley.',
    ],
  },
  laitlum: {
    slug: 'laitlum',
    name: 'Laitlum',
    region: 'East Khasi Hills',
    hero: {
      img: '/media/hero/laitlum-canyon-hero.webp',
      alt: 'Dry grass hilltop at Laitlum Canyon with a fenced viewpoint path descending toward a hazy valley',
      width: 2400,
      height: 1350,
      credit: 'PHOTO: MEDHI JYOTI, WIKIMEDIA COMMONS (CC BY 4.0)',
      caption: 'Laitlum Canyon, dry season, from the viewpoint.',
    },
    status: 'Not yet checked',
    statusKind: 'pending',
    lastChecked: 'No check yet',
    intro: 'The canyon ridge the hub lists, not covers.',
    overview: [
      'Laitlum is the canyon ridge the hub lists among its five destinations. No field check has been done there yet, and no timings, conditions, fares, or transport facts about it are verified.',
      'This overview exists so the destination is not presented as covered when it is not.',
    ],
    expect:
      'Nothing is published yet, because nothing is verified. Laitlum stays in the roadmap as a place to check, not as a place already covered.',
    experience: [
      {
        img: '/images/laitlum-main.webp',
        alt: 'Layered green ridges and the deep valley seen from the Laitlum viewpoint',
        width: 1000,
        height: 750,
        credit: 'PHOTO: ANKAN, WIKIMEDIA COMMONS (CC BY-SA 4.0)',
        caption: 'Layered ridges and the deep valley, from the viewpoint.',
      },
    ],
    planning: [
      { label: 'Getting there', text: 'Not yet checked.' },
      { label: 'Time to allow', text: 'Not yet checked.' },
      { label: 'What to carry', text: 'Not yet checked.' },
      { label: 'What to check', text: 'Access, conditions, open days, fares. Everything is pending a first check.' },
      { label: 'Transport', text: 'Not yet checked.' },
    ],
    categories: ['Planning realistic routes', 'Preparing for trails', 'Knowing what is open'],
    relatedLive: null,
    coming: null,
    notChecked: [
      'Access and transport.',
      'Conditions and timing.',
      'Open days.',
      'Fares, if any.',
      'Everything else. The whole destination is pending a first check.',
    ],
  },
};

const statusStyles: Record<Destination['statusKind'], string> = {
  live: 'bg-umngotTint text-umngotTealDark',
  coming: 'bg-sohraTint text-sohraAmber',
  pending: 'bg-cloudPaper/90 text-pineMuted',
};

export async function generateStaticParams() {
  return Object.keys(DESTINATIONS).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const d = DESTINATIONS[slug];
  if (!d) return {};
  return {
    title: `${d.name} | Cloudpeak Shillong`,
    description: d.overview[0],
    alternates: { canonical: `https://cloudpeak.in/destinations/${slug}` },
    openGraph: {
      title: `${d.name} | Cloudpeak Shillong`,
      description: d.overview[0],
      url: `https://cloudpeak.in/destinations/${slug}`,
      images: [{ url: `https://cloudpeak.in${d.hero.img}`, width: d.hero.width, height: d.hero.height, alt: d.hero.alt }],
    },
  };
}

export default async function DestinationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = DESTINATIONS[slug];
  if (!d) notFound();
  const others = Object.values(DESTINATIONS).filter((o) => o.slug !== slug);

  return (
    <div className="bg-cloudPaper text-pineInk">
      <ArticleProgress />
      {/* A. Large photographic hero */}
      <header className="relative bg-deepForest text-cloudPaper overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={d.hero.img}
            alt={d.hero.alt}
            width={d.hero.width}
            height={d.hero.height}
            fetchPriority="high"
            data-parallax="10" className="w-full h-[115%] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-deepForest via-deepForest/25 to-transparent" />
        </div>
        <div className="relative max-w-[1600px] mx-auto px-5 sm:px-8 pt-36 sm:pt-44 pb-12 sm:pb-16 min-h-[88svh] flex flex-col justify-end">
          <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-cloudPaper/70">
            <Link href="/#discover" className="hover:text-cloudPaper underline underline-offset-4">Destinations</Link>
            {' '} / {d.region}
          </p>
          <h1 data-reveal="rise" className="font-display font-semibold leading-[0.95] mt-4 text-[clamp(4rem,12vw,11rem)]">
            {d.name}
          </h1>
          <p className="text-base sm:text-xl text-cloudPaper/85 leading-relaxed max-w-2xl mt-4">
            {d.intro}
          </p>
          <p className="mt-5">
            <span className={`text-xs font-bold px-2.5 py-1 rounded ${statusStyles[d.statusKind]}`}>
              {d.status}
            </span>
          </p>
          <p className="font-mono text-[11px] tracking-wide text-cloudPaper/60 mt-5">
            {d.hero.credit}
          </p>
        </div>
      </header>

      {/* B. Introduction and practical summary */}
      <div className="max-w-measure mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="prose-guide">
          {d.overview.map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
          <h2>What to expect</h2>
          <p>{d.expect}</p>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-y border-stoneBorder py-6 mt-10">
          <div>
            <dt className="font-mono text-[11px] tracking-[0.18em] uppercase text-pineMuted">Region</dt>
            <dd className="font-semibold text-pineInk mt-1">{d.region}</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] tracking-[0.18em] uppercase text-pineMuted">Status</dt>
            <dd className="font-semibold text-pineInk mt-1">{d.status}</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] tracking-[0.18em] uppercase text-pineMuted">Last checked</dt>
            <dd className="font-semibold text-pineInk mt-1">{d.lastChecked}</dd>
          </div>
        </dl>
      </div>

      {/* C. Experience: large photographs */}
      <section className="max-w-[1600px] mx-auto px-5 sm:px-8 pb-12 sm:pb-16">
        <p className="eyebrow text-umngotTeal mb-3">The place</p>
        <h2 data-reveal="rise" className="font-display font-semibold leading-[1.02] text-pineInk text-[clamp(2.4rem,5vw,4.5rem)]">What it <span className="italic font-medium">looks like.</span></h2>
        <div className={`grid grid-cols-1 ${d.experience.length > 1 ? 'md:grid-cols-2' : ''} gap-6 lg:gap-10 mt-8`}>
          {d.experience.map((p) => (
            <figure key={p.img}>
              <div data-reveal="mask" className="overflow-hidden">
                <img
                  src={p.img}
                  alt={p.alt}
                  width={p.width}
                  height={p.height}
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
              <figcaption className="mt-3">
                <span className="font-display text-lg font-semibold text-pineInk block">{p.caption}</span>
                <span className="font-mono text-[10px] tracking-wide text-pineMuted/70 leading-relaxed">{p.credit}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* C2. Film, where one exists for this destination */}
      {d.film && (
        <section className="max-w-[1600px] mx-auto px-5 sm:px-8 pb-12 sm:pb-16">
          <p className="eyebrow text-umngotTeal mb-3">On the river</p>
          <h2 data-reveal="rise" className="font-display font-semibold leading-[1.02] text-pineInk text-[clamp(2.4rem,5vw,4.5rem)]">Boating <span className="italic font-medium">at Dawki.</span></h2>
          <ChapterVideo
            mp4={d.film.mp4}
            webm={d.film.webm}
            label={d.film.label}
            credit={d.film.credit}
            className="max-w-5xl mt-8"
          />
        </section>
      )}

      {/* D. Planning information */}
      <section className="max-w-[1600px] mx-auto px-5 sm:px-8 pb-12 sm:pb-16">
        <p className="eyebrow text-umngotTeal mb-3">Planning</p>
        <h2 data-reveal="rise" className="font-display font-semibold leading-[1.02] text-pineInk text-[clamp(2.4rem,5vw,4.5rem)]">Before <span className="italic font-medium">you go.</span></h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 mt-8">
          {d.planning.map((p) => (
            <div key={p.label} className="border-t border-stoneBorder pt-5">
              <h3 className="font-display text-xl font-semibold text-pineInk">{p.label}</h3>
              <p className="text-base text-pineMuted leading-relaxed mt-2">{p.text}</p>
            </div>
          ))}
          <div className="border-t border-stoneBorder pt-5">
            <h3 className="font-display text-xl font-semibold text-pineInk">Practical categories</h3>
            <p className="text-base text-pineMuted leading-relaxed mt-2">{d.categories.join(' · ')}</p>
          </div>
        </div>
      </section>

      {/* E. Field evidence */}
      <section className="max-w-measure mx-auto px-4 sm:px-6 pb-12 sm:pb-16">
        <div className="border-t border-stoneBorder pt-8">
          <p className="eyebrow text-umngotTeal mb-3">Field evidence</p>
          <h2 data-reveal="rise" className="font-display font-semibold leading-[1.02] text-pineInk text-[clamp(2.4rem,5vw,4.5rem)]">What is actually <span className="italic font-medium">checked.</span></h2>
          {d.relatedLive ? (
            <p className="text-base text-pineMuted leading-relaxed mt-4">
              <Link href={d.relatedLive.href} className="font-semibold text-umngotTeal underline underline-offset-2 hover:text-umngotTealDark">
                {d.relatedLive.label}
              </Link>
              {' '} - live, checked Dec 4, 2026.
            </p>
          ) : (
            <p className="text-base text-pineMuted leading-relaxed mt-4">
              No field notes live yet.
              {d.coming ? ` ${d.coming}` : ' This place stays in the roadmap until a first check happens.'}
            </p>
          )}
          <h3 className="text-base font-bold text-pineInk mt-8 mb-3">Not yet checked</h3>
          <ul className="space-y-2 text-base text-pineMuted leading-relaxed list-disc pl-5">
            {d.notChecked.map((item) => (
              <li key={item.slice(0, 32)}>{item}</li>
            ))}
          </ul>
          <p className="text-base text-pineMuted mt-8">
            How facts are checked:{' '}
            <Link href="/editorial-policy" className="font-semibold text-umngotTeal underline underline-offset-2 hover:text-umngotTealDark">
              Editorial policy
            </Link>
          </p>
        </div>
      </section>

      {/* F. Related destination stories, photographic */}
      <section className="max-w-[1600px] mx-auto px-5 sm:px-8 pb-16 sm:pb-24">
        <p className="eyebrow text-umngotTeal mb-3">Keep exploring</p>
        <h2 data-reveal="rise" className="font-display font-semibold leading-[1.02] text-pineInk text-[clamp(2.4rem,5vw,4.5rem)]">Keep <span className="italic font-medium">exploring.</span></h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {others.map((o) => (
            <Link key={o.slug} href={`/destinations/${o.slug}`} className="group block">
              <div data-reveal="mask" className="overflow-hidden relative">
                <img
                  src={o.hero.img}
                  alt={o.hero.alt}
                  width={o.hero.width}
                  height={o.hero.height}
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deepForest/85 via-deepForest/25 to-transparent px-4 pt-10 pb-3">
                  <span className="font-display text-2xl font-semibold text-cloudPaper">{o.name}</span>
                </div>
              </div>
              <p className="text-sm text-pineMuted leading-relaxed mt-3">{o.intro}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
