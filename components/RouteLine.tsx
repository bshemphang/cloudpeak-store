'use client';

import { useState } from 'react';

const stops = [
  {
    place: 'Shillong, Police Bazar',
    elev: '1,496 m',
    note: 'Start here. Markets, shared cabs, Sunday closures. Everything on this site is checked from this corner outward.',
    img: '/images/shillong-police-bazar.webp',
    imgAlt: 'Police Bazar street in Shillong, shops and people on a busy road',
    imgWidth: 900,
    imgHeight: 1200,
    credit: 'PHOTO: ANKAN, WIKIMEDIA COMMONS (CC BY-SA 4.0)',
  },
  {
    place: 'Upper Shillong',
    elev: '~1,900 m',
    note: 'The city thins out and the views open. Cabs get scarce after dark, so plan the return before you leave.',
    img: '/images/khasi-hills-valley.webp',
    imgAlt: 'Layered misty valleys at dawn in the Khasi hills',
    imgWidth: 1200,
    imgHeight: 795,
    credit: 'PHOTO: RPSINGH34, WIKIMEDIA COMMONS (CC BY-SA 4.0)',
  },
  {
    place: 'Sohra',
    elev: '1,484 m',
    note: 'Waterfalls and root bridges. Leave early, the 4:30 PM winter sunset ends the day, and the climb back is the real work.',
    img: '/images/sohra-monsoon-road.webp',
    imgAlt: 'Foggy wet road at Duwan Sing Syiem View Point near Sohra in monsoon',
    imgWidth: 1200,
    imgHeight: 900,
    credit: 'PHOTO: PP YOONUS, WIKIMEDIA COMMONS (PUBLIC DOMAIN)',
  },
  {
    place: 'Dawki',
    elev: '~100 m',
    note: 'Clear river water, November to February. Boats are priced per boat, not per person. Best light 10:30 AM to 1:30 PM.',
    img: '/images/dawki-umngot-hero.webp',
    imgAlt: 'Clear water of the Umngot River at Dawki over smooth stones, forested bank and tents',
    imgWidth: 800,
    imgHeight: 600,
    credit: 'PHOTO: ANKAN, WIKIMEDIA COMMONS (CC BY-SA 4.0)',
  },
];

export default function RouteLine() {
  const [selected, setSelected] = useState(0);
  const stop = stops[selected];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
      {/* Featured photograph, changes with the selected stop */}
      <figure className="lg:col-span-7">
        <div className="photo-zoom overflow-hidden">
          <img
            key={stop.img}
            src={stop.img}
            alt={stop.imgAlt}
            width={stop.imgWidth}
            height={stop.imgHeight}
            loading="lazy"
            className="w-full aspect-[4/3] object-cover"
          />
        </div>
        <figcaption className="font-mono text-[10px] tracking-wide text-pineMuted/70 mt-3 leading-relaxed">
          LOC: {stop.place.toUpperCase()} · {stop.credit}
        </figcaption>
      </figure>

      {/* Route thread: selectable stops in a vertical story sequence */}
      <div className="lg:col-span-5">
        <div className="relative pl-10">
          <div
            aria-hidden="true"
            className="trail-draw absolute left-[7px] top-2 bottom-2 w-px bg-umngotTeal/50"
          />
          <ol className="space-y-2">
            {stops.map((s, i) => (
              <li key={s.place} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-10 top-2 block w-[15px] h-[15px] rounded-full border-[3px] border-cloudPaper shadow-sm ${
                    i === selected ? 'bg-umngotTeal' : 'bg-pineMuted/40'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setSelected(i)}
                  aria-pressed={i === selected}
                  className={`block w-full text-left rounded-lg px-4 py-3 transition-colors ${
                    i === selected ? 'bg-mistSurface' : 'hover:bg-mistSurface/60'
                  }`}
                >
                  <span className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-umngotTealDark">
                    {s.elev}
                  </span>
                  <span className="block font-display text-2xl font-semibold text-pineInk mt-0.5">
                    {s.place}
                  </span>
                  {i === selected && (
                    <span className="block text-base text-pineMuted leading-relaxed mt-2">
                      {s.note}
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ol>
        </div>
        <p className="text-xs text-pineMuted mt-8 leading-relaxed">
          Elevations are approximate, from standard topographic references. Distances and drive
          times are checked against local operators, not guessed from a map.
        </p>
      </div>
    </div>
  );
}
