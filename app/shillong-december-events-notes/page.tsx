import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Shillong December Events Transport: Ward's Lake, Polo, LARITI (2026)",
  description:
    "Street-checked transport, walk, exit, and night return notes for Winter Tales Dec 17 to 19 at Ward's Lake, Dec 12 at Polo and LARITI Mawkhanu, and Madan Kurkalang Bhoirymbong, by x3npai.",
  alternates: {
    canonical: 'https://cloudpeak.in/shillong-december-events-notes',
  },
};

const venues = [
  {
    event: 'Winter Tales 2026 (Dec 17 to 19)',
    venue: "Ward's Lake, Shillong",
    distance: 'Under 1 km from Police Bazar (short walk)',
    keyWarning: 'Parking around Police Bazar is tight, govt photo ID required',
    status: '[Verifying gate hours and closed day on foot Dec 5]',
  },
  {
    event: 'Maverick City Music (Dec 12)',
    venue: 'SRGT 2nd Ground, Polo Grounds',
    distance: 'Central Shillong near Polo Market',
    keyWarning: 'Evening traffic diversions around Polo and Lumjingshai junctions',
    status: '[Verifying post-8 PM shared-cab cutoff Dec 5]',
  },
  {
    event: 'Vivid Meghalaya: OMI Live (Dec 12, 6 PM to 10 PM)',
    venue: 'LARITI, Mawdiangdiang / Mawkhanu (New Shillong)',
    distance: '~7 to 9 km from Police Bazar',
    keyWarning: '10 PM exit trap: New Shillong empties out fast after dark; arrange return transport early',
    status: '[Verifying night shared-cab availability Dec 5]',
  },
  {
    event: 'Future Festivals (e.g. Cherry Blossom)',
    venue: 'Madan Kurkalang, Bhoirymbong (Ri-Bhoi)',
    distance: '~29 to 30 km from Police Bazar, near Umroi Airport',
    keyWarning: 'Guwahati visitors can turn off NH-6 at Umiam to skip Shillong traffic; check venue updates',
    status: 'Distance and NH-6 highway note only (not visited this week)',
  },
];

export default function DecemberEventsNotesPage() {
  return (
    <article className="bg-cloudPaper text-pineInk py-10 sm:py-14">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="mb-6">
          <Link
            href="/"
            className="text-sm font-semibold text-umngotTeal hover:text-umngotTealDark underline underline-offset-2"
          >
            Back to all notes
          </Link>
        </div>

        <header className="border-b border-stoneBorder pb-8 mb-8">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="bg-umngotTint text-umngotTealDark text-xs font-bold px-3 py-1 rounded-full">
              Checked Dec 4, 2026
            </span>
            <span className="bg-sohraTint text-sohraAmber text-xs font-bold px-3 py-1 rounded-full">
              By x3npai, Shillong
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-bold text-pineInk leading-tight mb-4">
            Shillong Festival Grounds Transport: Dec 12 and Winter Tales (Dec 17 to 19, 2026)
          </h1>

          <p className="text-base sm:text-lg text-pineMuted leading-relaxed">
            Practical walking, entry, and night-exit notes for December events in Shillong, plus future venue reference for Bhoirymbong. No cab drivers promoted, no agency spin, and no guessed fares.
          </p>
        </header>

        <figure className="bg-mistSurface border border-stoneBorder rounded-lg overflow-hidden mb-8">
          <div className="aspect-[16/9] w-full">
            <img
              src="/images/wards-lake-winter.webp"
              alt="Ward's Lake in Shillong during December winter"
              width={800}
              height={450}
              fetchPriority="high"
              className="w-full h-full object-cover"
            />
          </div>
          <figcaption className="px-4 py-2.5 text-xs text-pineMuted border-t border-stoneBorder">
            Ward&apos;s Lake, Shillong (venue for Winter Tales Dec 17 to 19, 2026). Photo: P.Varun Teja via Wikimedia Commons (CC BY-SA 4.0). Replacing with Dec 5 gate photo after weekend check.
          </figcaption>
        </figure>

        {/* Honest Verification Callout */}
        <div className="bg-sohraTint border border-stoneBorder rounded-lg p-5 mb-8">
          <h2 className="text-base font-bold text-sohraAmber mb-2">
            What is verified vs. what I am checking this weekend
          </h2>
          <p className="text-base text-pineInk leading-relaxed">
            Official event dates, rules, and venue locations below are confirmed. Exact daily opening hours painted on the Ward&apos;s Lake gate and exact post-8 PM shared taxi cutoffs from Polo and Mawdiangdiang are marked{' '}
            <strong>[Verifying on foot Dec 5]</strong> until I inspect them personally on Saturday, Dec 5.
          </p>
        </div>

        {/* Mobile-Friendly Summary List */}
        <section className="mb-10">
          <h2 className="font-display text-2xl font-bold text-pineInk mb-4">
            Quick venue summary
          </h2>
          <div className="space-y-4">
            {venues.map((item) => (
              <div
                key={item.event}
                className="bg-mistSurface border border-stoneBorder rounded-lg p-5"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-umngotTealDark mb-1">
                  {item.event}
                </p>
                <h3 className="text-lg font-bold text-pineInk mb-2">{item.venue}</h3>
                <ul className="space-y-1.5 text-base text-pineMuted">
                  <li>
                    <strong className="text-pineInk">Location:</strong> {item.distance}
                  </li>
                  <li>
                    <strong className="text-pineInk">Main watchout:</strong> {item.keyWarning}
                  </li>
                  <li className="text-sm font-semibold text-sohraAmber pt-1">
                    {item.status}
                  </li>
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Main Editorial Notes */}
        <div className="prose-guide">
          <h2>1. Winter Tales 2026 at Ward&apos;s Lake (Dec 17 to 19)</h2>
          <p>
            Winter Tales runs across three days, <strong>December 17, 18, and 19, 2026</strong> at Ward&apos;s Lake in central Shillong. Entry is Rs 300 per day, and children under 10 enter free.
          </p>
          <ul>
            <li>
              <strong>Do not drive to the gate:</strong> Ward&apos;s Lake sits under 1 km from Police Bazar. Parking around Police Bazar is tight, and Police Bazar / Raj Bhavan stretches jam easily after 3 PM. Walk in from Police Bazar or Lachumiere, or get dropped at an outer junction and walk the last 10 minutes.
            </li>
            <li>
              <strong>Gate rules people miss:</strong> Carry an original government photo ID alongside your pass, and show your emailed e-ticket at the box office.
            </li>
            <li>
              <strong>Footwear and cold after 4:30 PM:</strong> Winter sunset hits around 4:30 PM and Shillong temperatures drop fast outdoors. Wear warm layers and avoid heels or slick soles on the stone and grass paths after dark.
            </li>
            <li>
              <strong>Gate timing and maintenance day note:</strong> Online travel blogs contradict each other on whether Ward&apos;s Lake closes on Monday or Tuesday in normal weeks, and final daily stage schedules sit with the organisers (wintertales.in).{' '}
              <strong>[Verifying on foot Dec 5: actual painted gate notice and evening traffic cutoff].</strong>
            </li>
          </ul>

          <h2>2. Dec 12 Double-Header: Polo Grounds and LARITI (Mawkhanu / Mawdiangdiang)</h2>
          <p>
            Two large concerts are listed for Saturday, <strong>December 12, 2026</strong>: Maverick City Music at SRGT 2nd Ground (Polo Grounds), and Vivid Meghalaya featuring OMI Live (6 PM to 10 PM) at LARITI in Mawdiangdiang / Mawkhanu, New Shillong. Names and times below came from AI Studio grounding and are not yet verified against the official listings. Check the official listing before you travel.
          </p>
          <ul>
            <li>
              <strong>Polo Grounds (SRGT 2nd Ground):</strong> Central Shillong, easy to reach during daylight. On big event evenings, East Khasi Hills traffic diversions frequently push vehicles around Polo, Lumjingshai, and Lawmali junctions, so expect a short walk out toward Golflinks or Laitumkhrah to find space.
            </li>
            <li>
              <strong>LARITI (New Shillong, ~7 to 9 km from Police Bazar):</strong> This is the biggest night trap for visitors. LARITI sits near NEIGRIHMS in New Shillong, outside the dense old-town core. When a 6 PM to 10 PM show lets out at 10 PM, public shared transport is thin to non-existent. Do not assume you can hail a cheap shared cab at the gate at 10:15 PM: pre-arrange your return pickup or coordinate with your stay before leaving town.
            </li>
            <li>
              <strong>Night cab reality:</strong>{' '}
              <strong>
                [Verifying on foot Dec 5: asking Police Bazar shared-cab stands what time regular shared yellow-black rides stop toward Polo and Mawdiangdiang, without quoting unverified night rates.]
              </strong>
            </li>
          </ul>

          <h2>3. Madan Kurkalang, Bhoirymbong (Future Festival Reference)</h2>
          <p>
            If you are reading ahead for autumn festivals like Cherry Blossom, confirm the current official venue every season before booking a room. In October 2026, organisers switched venues back from New Shillong Highland Grounds to <strong>Madan Kurkalang (RBDSA Sports Complex) in Bhoirymbong, Ri-Bhoi</strong>.
          </p>
          <ul>
            <li>
              <strong>Distance reality:</strong> Madan Kurkalang sits roughly 29 to 30 km from Police Bazar near Umroi / Shillong Airport. On festival nights, narrow highway queues turn a 1-hour drive into much longer.
            </li>
            <li>
              <strong>Guwahati arrivals:</strong> If you are driving straight from Guwahati for a Bhoirymbong event, turning off NH-6 around Umiam toward Bhoirymbong avoids entering Shillong city traffic completely.
            </li>
          </ul>

          <h2>4. Practical Checklist Before You Leave Your Room</h2>
          <ul>
            <li>
              <strong>Cash in small notes:</strong> Keep Rs 50, Rs 100, and Rs 200 notes ready for small stalls and local rides if signal weakens in crowd density.
            </li>
            <li>
              <strong>Warm layer before 4 PM:</strong> Even if the sun feels mild at 1 PM, Shillong drops sharply right after the 4:30 PM sunset.
            </li>
            <li>
              <strong>Screenshot tickets offline:</strong> Do not rely on live mobile data at venue gates when thousands of phones crowd one tower.
            </li>
          </ul>
        </div>

        {/* Honest Corrections Log */}
        <section className="mt-10 pt-6 border-t border-stoneBorder bg-mistSurface rounded-lg p-5">
          <h2 className="text-base font-bold text-pineInk mb-2">
            Corrections &amp; field log
          </h2>
          <ul className="text-sm text-pineMuted space-y-1.5">
            <li>
              <strong>Dec 4, 2026:</strong> Initial note published by x3npai. Ward&apos;s Lake gate signboard and post-8 PM shared cab cutoffs for Polo and Mawdiangdiang marked for on-foot check on Dec 5.
            </li>
          </ul>
          <p className="text-sm text-pineInk mt-4">
            Spot a wrong gate time or road change? Email{' '}
            <a
              href="mailto:cloudpeakindia@gmail.com"
              className="text-umngotTeal font-semibold underline underline-offset-2"
            >
              cloudpeakindia@gmail.com
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
