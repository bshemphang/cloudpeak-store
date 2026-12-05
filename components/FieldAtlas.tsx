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
      {/* Illustrative map */}
      <div className="lg:col-span-3 bg-mistSurface border border-stoneBorder rounded-xl overflow-hidden">
        <svg
          viewBox="0 0 800 500"
          className="w-full h-auto block"
          role="img"
          aria-label="Illustrative overview of five Meghalaya destinations: Shillong, Sohra, Nongriat, Dawki, and Laitlum"
        >
          {/* Contour rings */}
          <g fill="none" stroke="#15221E" strokeOpacity="0.08" strokeWidth="1">
            <ellipse cx="380" cy="170" rx="180" ry="110" />
            <ellipse cx="380" cy="170" rx="260" ry="160" />
            <ellipse cx="380" cy="170" rx="330" ry="210" />
            <ellipse cx="620" cy="370" rx="120" ry="70" />
            <ellipse cx="620" cy="370" rx="180" ry="110" />
          </g>
          {/* River line toward Dawki */}
          <path
            d="M 430 60 C 500 140, 540 240, 600 330 S 640 420, 620 470"
            fill="none"
            stroke="#0F6B5C"
            strokeOpacity="0.45"
            strokeWidth="2"
          />
          {/* Road lines */}
          <g fill="none" stroke="#8A8478" strokeWidth="1.5" strokeDasharray="5 4">
            <path d="M 380 170 L 320 320 L 360 400" />
            <path d="M 380 170 L 560 160" />
            <path d="M 380 170 L 620 370" />
          </g>
          {/* Route highlight from Shillong to the selected place */}
          {selectedId !== 'shillong' && (
            <path
              d={`M 380 170 L ${selected.x} ${selected.y}`}
              fill="none"
              stroke="#0F6B5C"
              strokeWidth="2.5"
            />
          )}
          {/* Place nodes */}
          {PLACES.map((place) => (
            <g
              key={place.id}
              onClick={() => setSelectedId(place.id)}
              className="cursor-pointer"
            >
              <circle
                cx={place.x}
                cy={place.y}
                r={place.id === selectedId ? 26 : 18}
                fill="#FBFBF9"
                fillOpacity="0.35"
              />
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
                y={place.y - 20}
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
        </svg>
        <p className="font-mono text-[11px] tracking-wide text-pineMuted bg-cloudPaper px-4 py-3 border-t border-stoneBorder leading-relaxed">
          ILLUSTRATIVE OVERVIEW, NOT A NAVIGATION MAP · ELEVATIONS ARE APPROXIMATE · POSITIONS SHOW RELATIVE DIRECTION ONLY
        </p>
      </div>

      {/* Destination list and panel */}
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

        <div className="bg-cloudPaper border border-stoneBorder rounded-xl p-6 mt-4">
          <p className="eyebrow text-umngotTeal mb-2">Field Atlas</p>
          <h3 className="font-display text-3xl font-semibold text-pineInk">{selected.name}</h3>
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
  );
}
