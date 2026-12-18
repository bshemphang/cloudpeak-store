'use client';

import { useState } from 'react';

type Venue = 'wards' | 'polo' | 'lariti';
type Leaving = '6:30' | '9:00' | '11:00';

const venues: { id: Venue; label: string; short: string }[] = [
  { id: 'wards', label: "Ward's Lake", short: 'Winter Tales, Dec 17 to 19' },
  { id: 'polo', label: 'Polo Grounds', short: 'Maverick City Music, Dec 12' },
  { id: 'lariti', label: 'LARITI', short: 'OMI Live 6 to 10 PM, Dec 12' },
];

const leavings: { id: Leaving; label: string }[] = [
  { id: '6:30', label: '6:30 AM' },
  { id: '9:00', label: '9:00 AM' },
  { id: '11:00', label: '11:00 AM' },
];

const venueAdvice: Record<Venue, string[]> = {
  wards: [
    'Winter Tales entry is Rs 300 a day, children under 10 free. Carry a government photo ID with your e-ticket.',
    'Walk in from Police Bazar, under 1 km. Parking around Police Bazar is tight and jams after 3 PM.',
    'Sunset is about 4:30 PM and the temperature drops fast after dark. Bring a warm layer before you go in.',
  ],
  polo: [
    'Maverick City Music, Dec 12, central Shillong. Expect traffic diversions around Polo, Lumjingshai, and Lawmali in the evening.',
    'Shared cabs thin out after about 8 PM. Pre-arrange your return pickup, or walk out toward Golflinks or Laitumkhrah to find space.',
  ],
  lariti: [
    'OMI Live runs 6 to 10 PM, Dec 12, about 7 to 9 km from Police Bazar in New Shillong.',
    'The 10 PM exit is the risk. New Shillong empties out after dark. Pre-arrange your return pickup before you leave town, and do not rely on hailing a shared cab at the gate.',
  ],
};

const leavingAdvice: Record<Leaving, string> = {
  '6:30':
    'Early start. You beat the traffic and the crowds, and you are back in Shillong well before the 4:30 PM sunset.',
  '9:00':
    'Comfortable start for Dawki or Sohra. Leave the far stop by 2 PM to be back before sunset.',
  '11:00':
    'Late start. Pick one place, not two. The 4:30 PM sunset ends the day, and the drive back eats the light.',
};

export default function SunsetWidget() {
  const [venue, setVenue] = useState<Venue>('wards');
  const [leaving, setLeaving] = useState<Leaving>('6:30');

  return (
    <div className="bg-deepForest text-cloudPaper rounded-xl overflow-hidden">
      <div className="p-6 sm:p-8">
        <p className="eyebrow text-cloudPaper/60 mb-3">Sunset and cost reality</p>
        <h3 className="font-display text-2xl sm:text-3xl font-semibold leading-snug">
          Will you make it back before dark?
        </h3>
        <p className="text-base text-cloudPaper/75 leading-relaxed mt-2 max-w-measure">
          Winter sunset is about 4:30 PM. Pick a venue and a leaving time, and this shows what
          stays open, when the return gets hard, and how much cash to carry. No fares are guessed.
        </p>

        <div className="mt-6">
          <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-cloudPaper/60 mb-2">
            Where are you going?
          </p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Venue">
            {venues.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setVenue(v.id)}
                aria-pressed={venue === v.id}
                className={`px-4 py-2.5 rounded-full text-sm font-semibold border transition-colors ${
                  venue === v.id
                    ? 'bg-cloudPaper text-pineInk border-cloudPaper'
                    : 'border-cloudPaper/40 text-cloudPaper hover:bg-cloudPaper/10'
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
          <p className="text-sm text-cloudPaper/60 mt-2">
            {venues.find((v) => v.id === venue)?.short}
          </p>
        </div>

        <div className="mt-6">
          <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-cloudPaper/60 mb-2">
            Leaving Shillong at
          </p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Leaving time">
            {leavings.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => setLeaving(l.id)}
                aria-pressed={leaving === l.id}
                className={`px-4 py-2.5 rounded-full text-sm font-semibold border transition-colors ${
                  leaving === l.id
                    ? 'bg-cloudPaper text-pineInk border-cloudPaper'
                    : 'border-cloudPaper/40 text-cloudPaper hover:bg-cloudPaper/10'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-7 border-t border-cloudPaper/20 pt-6 space-y-3">
          {venueAdvice[venue].map((line) => (
            <p key={line} className="text-base text-cloudPaper/90 leading-relaxed">
              {line}
            </p>
          ))}
          <p className="text-base text-cloudPaper/90 leading-relaxed">
            {leavingAdvice[leaving]}
          </p>
          <p className="text-base text-cloudPaper/90 leading-relaxed">
            Carry Rs 50, Rs 100, and Rs 200 notes. Small stalls and local rides may not take UPI
            in a crowd.
          </p>
        </div>

        <p className="text-xs text-cloudPaper/55 mt-6 leading-relaxed">
          Shared-cab cutoffs are a local pattern, not a timetable. Confirm on the night. Fares are
          never guessed here, and nothing on this page is a booking.
        </p>
      </div>
    </div>
  );
}
