'use client';

import { useState } from 'react';
import Link from 'next/link';

type Place = {
  id: string;
  name: string;
  x: number;
  y: number;
  elevation: string;
  blurb: string;
  status: string;
  statusKind: 'live' | 'coming' | 'pending';
  href: string;
  img: string;
  imgAlt: string;
  imgWidth: number;
  imgHeight: number;
  credit: string;
  related: { label: string; href: string } | null;
};

const PLACES: Place[] = [
  {
    id: 'shillong',
    name: 'Shillong',
    x: 380,
    y: 170,
    elevation: '1,496 m, Police Bazar',
    blurb: 'The base for the hub: markets, shared cabs, Sunday closures, and night returns.',
    status: '1 live note',
    statusKind: 'live',
    href: '/destinations/shillong',
    img: '/images/shillong-main.webp',
    imgAlt: 'Shillong city seen from Don Bosco Museum, houses spread across forested hills',
    imgWidth: 900,
    imgHeight: 675,
    credit: 'PHOTO: ANKAN, WIKIMEDIA COMMONS (CC BY-SA 4.0)',
    related: { label: 'December Events Notes', href: '/shillong-december-events-notes' },
  },
  {
    id: 'sohra',
    name: 'Sohra',
    x: 320,
    y: 320,
    elevation: '1,484 m',
    blurb: 'Waterfall and root-bridge country. Thin falls in winter, dry trails, leave early.',
    status: 'Coming Dec 7',
    statusKind: 'coming',
    href: '/destinations/sohra',
    img: '/images/sohra-main.webp',
    imgAlt: 'Nohkalikai Falls plunging down a forested cliff into a blue pool near Sohra',
    imgWidth: 700,
    imgHeight: 525,
    credit: 'PHOTO: ANKAN, WIKIMEDIA COMMONS (CC BY-SA 4.0)',
    related: { label: 'Winter Sohra, Dawki and Nongriat Timing Math', href: '/#the-notes' },
  },
  {
    id: 'nongriat',
    name: 'Nongriat',
    x: 360,
    y: 400,
    elevation: 'Valley floor, below Sohra',
    blurb: 'Double Decker Living Root Bridge. A full day down into the valley and back up.',
    status: 'Coming Dec 7',
    statusKind: 'coming',
    href: '/destinations/nongriat',
    img: '/images/nongriat-main.webp',
    imgAlt: 'The Double Decker Living Root Bridge at Nongriat, two tiers of woven roots spanning a forest stream',
    imgWidth: 700,
    imgHeight: 466,
    credit: 'PHOTO: CHIRANJEEB BAUL, WIKIMEDIA COMMONS (CC BY-SA 4.0)',
    related: { label: 'Winter Sohra, Dawki and Nongriat Timing Math', href: '/#the-notes' },
  },
  {
    id: 'dawki',
    name: 'Dawki',
    x: 620,
    y: 370,
    elevation: 'About 100 m',
    blurb: 'Umngot river, clearest Nov to Feb, best light 10:30 AM to 1:30 PM.',
    status: 'Coming Dec 7',
    statusKind: 'coming',
    href: '/destinations/dawki',
    img: '/images/dawki-boats.webp',
    imgAlt: 'Wooden boats moored on the clear green Umngot River at Dawki',
    imgWidth: 1000,
    imgHeight: 671,
    credit: 'PHOTO: MADHUMITA DAS, WIKIMEDIA COMMONS (CC BY-SA 4.0)',
    related: { label: 'Winter Sohra, Dawki and Nongriat Timing Math', href: '/#the-notes' },
  },
  {
    id: 'laitlum',
    name: 'Laitlum',
    x: 560,
    y: 160,
    elevation: 'Ridge east of Shillong',
    blurb: 'Canyon ridge. No field check yet, everything pending a first visit.',
    status: 'Not yet checked',
    statusKind: 'pending',
    href: '/destinations/laitlum',
    img: '/images/laitlum-main.webp',
    imgAlt: 'Layered green ridges and the deep valley seen from the Laitlum viewpoint',
    imgWidth: 1000,
    imgHeight: 750,
    credit: 'PHOTO: ANKAN, WIKIMEDIA COMMONS (CC BY-SA 4.0)',
    related: null,
  },
];

const statusStyles: Record<Place['statusKind'], string> = {
  live: 'bg-umngotTint text-umngotTealDark',
  coming: 'bg-sohraTint text-sohraAmber',
  pending: 'bg-mistSurface border border-stoneBorder text-pineMuted',
};

export default function FieldAtlas() {
  const [selectedId, setSelectedId] = useState('shillong');
  const selected = PLACES.find((p) => p.id === selectedId) ?? PLACES[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
      {/* Illustrated atlas map */}
      <div className="lg:col-span-3 bg-mistSurface border border-stoneBorder rounded-xl overflow-hidden">
        <svg
          viewBox="0 0 800 500"
          className="w-full h-auto block"
          role="img"
          aria-label="Illustrative overview of five Meghalaya destinations: Shillong, Sohra, Nongriat, Dawki, and Laitlum"
        >
          {/* Terrain wash */}
          <rect x="0" y="0" width="800" height="500" fill="#E8EEEA" />
          <path
            d="M 0 420 C 200 380, 380 450, 560 410 S 760 430, 800 400 L 800 500 L 0 500 Z"
            fill="#15221E"
            fillOpacity="0.05"
          />
          {/* Contour detail around the Shillong massif */}
          <g fill="none" stroke="#15221E" strokeOpacity="0.10" strokeWidth="1">
            <path d="M 220 120 C 280 60, 420 50, 500 110 C 560 160, 520 240, 430 250 C 330 260, 200 220, 220 120 Z" />
            <path d="M 250 140 C 300 95, 400 85, 465 130 C 515 170, 480 220, 410 228 C 330 236, 240 205, 250 140 Z" />
            <path d="M 285 160 C 325 125, 390 118, 435 150 C 470 180, 445 215, 395 220 C 340 225, 280 195, 285 160 Z" />
          </g>
          {/* Contour detail around the Dawki lowland */}
          <g fill="none" stroke="#15221E" strokeOpacity="0.10" strokeWidth="1">
            <path d="M 540 300 C 590 270, 680 275, 720 320 C 750 360, 720 420, 650 430 C 580 440, 520 390, 540 300 Z" />
            <path d="M 565 320 C 600 295, 660 300, 690 335 C 715 365, 690 405, 640 412 C 595 418, 550 375, 565 320 Z" />
          </g>
          {/* Southern ridge contours */}
          <g fill="none" stroke="#15221E" strokeOpacity="0.07" strokeWidth="1">
            <path d="M 120 380 C 220 350, 320 400, 430 375 S 640 395, 760 370" />
            <path d="M 120 410 C 220 380, 320 430, 430 405 S 640 425, 760 400" />
          </g>
          {/* Umngot river, flowing south-east toward Dawki */}
          <path
            d="M 430 30 C 470 90, 450 150, 500 210 C 540 260, 590 300, 620 370"
            fill="none"
            stroke="#0F6B5C"
            strokeOpacity="0.25"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M 430 30 C 470 90, 450 150, 500 210 C 540 260, 590 300, 620 370"
            fill="none"
            stroke="#0F6B5C"
            strokeOpacity="0.65"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <text x="520" y="180" fontSize="11" fontFamily="IBM Plex Mono, ui-monospace, monospace" letterSpacing="2" fill="#0F6B5C" fillOpacity="0.7" transform="rotate(58 520 180)">
            UMNGOT RIVER
          </text>
          {/* Roads: solid main road Shillong to Sohra, dashed others */}
          <path d="M 380 170 L 320 320 L 360 400" fill="none" stroke="#8A8478" strokeWidth="2" />
          <path d="M 380 170 L 560 160" fill="none" stroke="#8A8478" strokeWidth="1.5" strokeDasharray="6 4" />
          <path d="M 380 170 L 620 370" fill="none" stroke="#8A8478" strokeWidth="1.5" strokeDasharray="6 4" />
          {/* Route highlight from Shillong to the selected place */}
          {selectedId !== 'shillong' && (
            <path
              d={`M 380 170 L ${selected.x} ${selected.y}`}
              fill="none"
              stroke="#0F6B5C"
              strokeWidth="2.5"
            />
          )}
          {/* Compass */}
          <g transform="translate(745 55)" aria-hidden="true">
            <circle r="20" fill="#FBFBF9" fillOpacity="0.7" stroke="#15221E" strokeOpacity="0.2" />
            <path d="M 0 -12 L 5 6 L 0 2 L -5 6 Z" fill="#15221E" />
            <text y="-24" textAnchor="middle" fontSize="11" fontFamily="IBM Plex Mono, ui-monospace, monospace" fontWeight="700" fill="#15221E">N</text>
          </g>
          {/* Place nodes */}
          {PLACES.map((place) => (
            <g
              key={place.id}
              onClick={() => setSelectedId(place.id)}
              className="cursor-pointer"
            >
              {place.id === selectedId && (
                <circle
                  cx={place.x}
                  cy={place.y}
                  r="14"
                  fill="none"
                  stroke="#0F6B5C"
                  strokeWidth="1.5"
                  className="atlas-ring"
                />
              )}
              <circle
                cx={place.x}
                cy={place.y}
                r={place.id === selectedId ? 9 : 6}
                fill={place.id === selectedId ? '#0F6B5C' : '#15221E'}
                stroke="#FBFBF9"
                strokeWidth="2"
              />
              <text
                x={place.x}
                y={place.y - 22}
                textAnchor="middle"
                className="fill-pineInk"
                fontSize="13"
                fontFamily="IBM Plex Mono, ui-monospace, monospace"
                fontWeight="600"
                letterSpacing="1"
              >
                {place.name.toUpperCase()}
              </text>
            </g>
          ))}
          <text x="24" y="480" fontSize="11" fontFamily="IBM Plex Mono, ui-monospace, monospace" letterSpacing="1.5" fill="#15221E" fillOpacity="0.45">
            NOT TO SCALE · RELATIVE DIRECTION ONLY
          </text>
        </svg>
        <p className="font-mono text-[11px] tracking-wide text-pineMuted bg-cloudPaper px-4 py-3 border-t border-stoneBorder leading-relaxed">
          ILLUSTRATIVE OVERVIEW, NOT A NAVIGATION MAP · ELEVATIONS ARE APPROXIMATE · POSITIONS SHOW RELATIVE DIRECTION ONLY
        </p>
      </div>

      {/* Destination list and photographic panel */}
      <div className="lg:col-span-2">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a destination">
          {PLACES.map((place) => (
            <button
              key={place.id}
              type="button"
              onClick={() => setSelectedId(place.id)}
              aria-pressed={selectedId === place.id}
              className={`text-sm font-semibold px-4 py-2.5 rounded-full border transition-colors ${
                selectedId === place.id
                  ? 'bg-umngotTeal text-white border-umngotTeal'
                  : 'bg-cloudPaper text-pineInk border-stoneBorder hover:border-umngotTeal'
              }`}
            >
              {place.name}
            </button>
          ))}
        </div>

        <div className="bg-cloudPaper border border-stoneBorder rounded-xl overflow-hidden mt-4">
          <div className="photo-zoom overflow-hidden">
            <img
              key={selected.img}
              src={selected.img}
              alt={selected.imgAlt}
              width={selected.imgWidth}
              height={selected.imgHeight}
              loading="lazy"
              className="w-full aspect-[16/10] object-cover"
            />
          </div>
          <div className="p-6">
            <p className="font-mono text-[10px] tracking-wide text-pineMuted/70 leading-relaxed">
              {selected.credit}
            </p>
            <h3 className="font-display text-3xl font-semibold text-pineInk mt-3">{selected.name}</h3>
            <p className="font-mono text-[12px] tracking-wide text-pineMuted mt-2">
              ELEV: {selected.elevation.toUpperCase()}
            </p>
            <p className="text-base text-pineMuted leading-relaxed mt-3">{selected.blurb}</p>
            <p className="mt-4">
              <span className={`text-xs font-bold px-2.5 py-1 rounded ${statusStyles[selected.statusKind]}`}>
                {selected.status}
              </span>
            </p>
            {selected.related && (
              <p className="text-base text-pineMuted leading-relaxed mt-4">
                Related: {' '}
                <Link href={selected.related.href} className="font-semibold text-umngotTeal underline underline-offset-2 hover:text-umngotTealDark">
                  {selected.related.label}
                </Link>
              </p>
            )}
            <Link
              href={selected.href}
              className="inline-flex items-center justify-center bg-umngotTeal text-white text-base font-semibold px-6 py-3.5 rounded-full hover:bg-umngotTealDark transition-colors mt-6"
            >
              Open the {selected.name} guide
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
