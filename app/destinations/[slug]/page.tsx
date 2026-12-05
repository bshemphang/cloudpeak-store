import Link from 'next/link';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';

type Destination = {
  slug: string;
  name: string;
  region: string;
  img: string;
  imgAlt: string;
  imgWidth: number;
  imgHeight: number;
  credit: string;
  status: string;
  statusKind: 'live' | 'coming' | 'pending';
  overview: string[];
  expect: string;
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
    img: '/images/wards-lake-winter.webp',
    imgAlt: 'White footbridge over Ward’s Lake in Shillong',
    imgWidth: 790,
    imgHeight: 523,
    credit: 'PHOTO: P.VARUN TEJA, WIKIMEDIA COMMONS (CC BY-SA 4.0)',
    status: '1 live note',
    statusKind: 'live',
    overview: [
      'Shillong is the base for the hub, at about 1,496 m around Police Bazar. Markets, shared cabs, and Sunday closures are all planned from this corner outward.',
      'Winter Tales runs Dec 17 to 19, 2026 at Ward’s Lake, under 1 km from Police Bazar, with entry at Rs 300 a day, children under 10 free, and a government photo ID asked at the gate. Walk in, because parking around Police Bazar is tight and the roads jam easily after 3 PM.',
    ],
    expect:
      'A small hill city where the practical questions are transport, closures, and night returns. Dec 12 brings two evening events, at Polo Grounds and at LARITI in Mawdiangdiang, about 7 to 9 km out. Both are listed in event coverage but not confirmed against official listings, so they are marked verifying, and the risk on Dec 12 is the return after 10 PM, not getting there. Winter sunset is about 4:30 PM, and the temperature drops fast after it, so carry a warm layer and cash in Rs 50, Rs 100, and Rs 200 notes.',
    categories: ['Getting around', 'Knowing what is open', 'Planning realistic routes', 'Cash and network'],
    relatedLive: { label: 'December Events Notes', href: '/shillong-december-events-notes' },
    coming: 'Sunday Open Audit, coming Dec 8.',
    notChecked: [
      'Ward’s Lake gate signboard hours, pending the Dec 5 walk.',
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
    img: '/images/sohra-main.webp',
    imgAlt: 'Nohkalikai Falls plunging down a forested cliff into a blue pool near Sohra',
    imgWidth: 700,
    imgHeight: 525,
    credit: 'PHOTO: ANKAN, WIKIMEDIA COMMONS (CC BY-SA 4.0)',
    status: 'Coming Dec 7',
    statusKind: 'coming',
    overview: [
      'Sohra sits on the southern edge of the Khasi plateau at about 1,484 m. It is the waterfall and root-bridge country of the hub.',
      'In winter the trade is clear views and dry trails against thin waterfalls. Multiple independent travel guides agree the rain-fed falls shrink to thin threads from December to February, while the dry season is the best window for the trails. That seasonal pattern is cross-checked from published guides, not field checked.',
    ],
    expect:
      'Leave early. The winter sunset is about 4:30 PM, and the climb back from the valley is the real work. Expect thin falls in winter, not monsoon thunder.',
    categories: ['Planning realistic routes', 'Preparing for trails', 'Getting around', 'Knowing what is open'],
    relatedLive: null,
    coming: 'Winter Sohra, Dawki and Nongriat Timing Math, coming Dec 7.',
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
    img: '/images/dawki-umngot-hero.webp',
    imgAlt: 'Clear water of the Umngot River at Dawki over smooth stones, forested bank and tents',
    imgWidth: 800,
    imgHeight: 600,
    credit: 'PHOTO: ANKAN, WIKIMEDIA COMMONS (CC BY-SA 4.0)',
    status: 'Coming Dec 7',
    statusKind: 'coming',
    overview: [
      'Dawki sits low, at about 100 m, on the Umngot river near the Bangladesh border. The river runs clearest November to February, with the best light from 10:30 AM to 1:30 PM.',
      'Boats are priced per boat for up to 4 to 5 people, at a reported figure of about Rs 500 to 800. That figure comes from a planning blueprint and is not locally verified, so it is marked reported, not verified.',
    ],
    expect:
      'Clear winter water and a small riverside settlement, not a resort town. Plan around the light window and the daylight left for the return, and carry cash in small notes.',
    categories: ['Planning realistic routes', 'Getting around', 'Cash and network'],
    relatedLive: null,
    coming: 'Winter Sohra, Dawki and Nongriat Timing Math, coming Dec 7.',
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
    img: '/images/nongriat-main.webp',
    imgAlt: 'The Double Decker Living Root Bridge at Nongriat, two tiers of woven roots spanning a forest stream',
    imgWidth: 700,
    imgHeight: 466,
    credit: 'PHOTO: CHIRANJEEB BAUL, WIKIMEDIA COMMONS (CC BY-SA 4.0)',
    status: 'Coming Dec 7',
    statusKind: 'coming',
    overview: [
      'Nongriat is the valley village below Sohra, home of the Double Decker Living Root Bridge. The visit is a walk down into the valley and a climb back out, so it is a full-day commitment in winter daylight.',
      'The Double Decker Root Bridge is closed to day visitors on Sundays.',
    ],
    expect:
      'Forest trails, water crossings, and a steep return climb. Leave early, because the winter sunset is about 4:30 PM and the climb back is the real work.',
    categories: ['Preparing for trails', 'Planning realistic routes', 'Getting around', 'Cash and network'],
    relatedLive: null,
    coming: 'Winter Sohra, Dawki and Nongriat Timing Math, coming Dec 7, and Cash and Zero-Network Realities, coming Dec 9.',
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
    img: '/images/laitlum-main.webp',
    imgAlt: 'Layered green ridges and the deep valley seen from the Laitlum viewpoint',
    imgWidth: 1000,
    imgHeight: 750,
    credit: 'PHOTO: ANKAN, WIKIMEDIA COMMONS (CC BY-SA 4.0)',
    status: 'Not yet checked',
    statusKind: 'pending',
    overview: [
      'Laitlum is the canyon ridge the hub lists among its five destinations. No field check has been done there yet, and no timings, conditions, fares, or transport facts about it are verified.',
      'This overview exists so the destination is not presented as covered when it is not.',
    ],
    expect:
      'Nothing is published yet, because nothing is verified. Laitlum stays in the roadmap as a place to check, not as a place already covered.',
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
  pending: 'bg-mistSurface border border-stoneBorder text-pineMuted',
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
      images: [{ url: `https://cloudpeak.in${d.img}`, width: d.imgWidth, height: d.imgHeight, alt: d.imgAlt }],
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
      <div className="max-w-measure mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <Link
          href="/#destinations"
          className="text-sm font-semibold text-umngotTeal hover:text-umngotTealDark underline underline-offset-2"
        >
          Back to destinations
        </Link>

        <p className="eyebrow text-umngotTeal mt-8 mb-3">
          Destination · {d.region}
        </p>
        <h1 className="font-display text-4xl sm:text-[3.5rem] font-semibold leading-tight text-pineInk">
          {d.name}
        </h1>
        <p className="mt-4">
          <span className={`text-xs font-bold px-2.5 py-1 rounded ${statusStyles[d.statusKind]}`}>
            {d.status}
          </span>
        </p>

        <figure className="bg-mistSurface border border-stoneBorder rounded-lg overflow-hidden mt-8">
          <div className="aspect-[16/10] w-full photo-zoom">
            <img
              src={d.img}
              alt={d.imgAlt}
              width={d.imgWidth}
              height={d.imgHeight}
              fetchPriority="high"
              className="w-full h-full object-cover"
            />
          </div>
          <figcaption className="font-mono text-[11px] tracking-wide text-pineMuted px-4 py-3 border-t border-stoneBorder leading-relaxed">
            LOC: {d.name.toUpperCase()}, MEGHALAYA · {d.credit}
          </figcaption>
        </figure>

        <div className="prose-guide mt-10">
          {d.overview.map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
          <h2>What to expect</h2>
          <p>{d.expect}</p>
        </div>

        <section className="mt-10">
          <h2 className="text-base font-bold text-pineInk mb-3">Practical categories</h2>
          <div className="flex flex-wrap gap-2">
            {d.categories.map((c) => (
              <span key={c} className="text-sm font-semibold bg-mistSurface border border-stoneBorder text-pineInk px-3.5 py-2 rounded-full">
                {c}
              </span>
            ))}
          </div>
        </section>

        <section className="mt-10 pt-6 border-t border-stoneBorder">
          <h2 className="text-base font-bold text-pineInk mb-3">Field notes for this place</h2>
          {d.relatedLive ? (
            <p className="text-base text-pineMuted leading-relaxed">
              <Link href={d.relatedLive.href} className="font-semibold text-umngotTeal underline underline-offset-2 hover:text-umngotTealDark">
                {d.relatedLive.label}
              </Link>
              {' '} - live, checked Dec 4, 2026.
            </p>
          ) : (
            <p className="text-base text-pineMuted leading-relaxed">
              No field notes live yet.
              {d.coming ? ` ${d.coming}` : ' This place stays in the roadmap until a first check happens.'}
            </p>
          )}
        </section>

        <section className="mt-10 pt-6 border-t border-stoneBorder">
          <h2 className="text-base font-bold text-pineInk mb-3">Not yet checked</h2>
          <ul className="space-y-2 text-base text-pineMuted leading-relaxed list-disc pl-5">
            {d.notChecked.map((item) => (
              <li key={item.slice(0, 32)}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="mt-10 pt-6 border-t border-stoneBorder">
          <h2 className="text-base font-bold text-pineInk mb-3">Other destinations</h2>
          <ul className="space-y-2.5 text-base">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/destinations/${o.slug}`} className="font-semibold text-umngotTeal underline underline-offset-2 hover:text-umngotTealDark">
                  {o.name}
                </Link>
                <span className="text-pineMuted"> - {o.overview[0].slice(0, 80)}…</span>
              </li>
            ))}
          </ul>
          <p className="text-base text-pineMuted mt-6">
            How facts are checked:{' '}
            <Link href="/editorial-policy" className="font-semibold text-umngotTeal underline underline-offset-2 hover:text-umngotTealDark">
              Editorial policy
            </Link>
          </p>
        </section>
      </div>
    </div>
  );
}
