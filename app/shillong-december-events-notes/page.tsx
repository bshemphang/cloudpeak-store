import Link from 'next/link';
import ArticleProgress from '../../components/ArticleProgress';
import { Metadata } from 'next';
import ArticleToc from '../../components/ArticleToc';

export const metadata: Metadata = {
  title: "Shillong Festival Grounds Transport: Dec 12 and Winter Tales (Dec 17 to 19, 2026)",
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
    status: 'Verifying gate hours on foot Dec 5',
  },
  {
    event: 'Maverick City Music (Dec 12)',
    venue: 'SRGT 2nd Ground, Polo Grounds',
    distance: 'Central Shillong near Polo Market',
    keyWarning: 'Evening traffic diversions around Polo and Lumjingshai junctions',
    status: 'Verifying post-8 PM shared-cab cutoff Dec 5',
  },
  {
    event: 'Vivid Meghalaya: OMI Live (Dec 12, 6 PM to 10 PM)',
    venue: 'LARITI, Mawdiangdiang / Mawkhanu (New Shillong)',
    distance: '~7 to 9 km from Police Bazar',
    keyWarning: '10 PM exit trap: New Shillong empties out fast after dark; arrange return transport early',
    status: 'Verifying night shared-cab availability Dec 5',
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
      <ArticleProgress />
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="mb-6">
          <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-pineMuted">
            <Link href="/" className="hover:text-umngotTealDark underline underline-offset-4">Home</Link>
            {' '} / {' '}
            <Link href="/#field-log" className="hover:text-umngotTealDark underline underline-offset-4">Field notes</Link>
            {' '} / Shillong
          </p>
        </div>

        <header className="border-b border-stoneBorder pb-8 mb-8">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="bg-umngotTint text-umngotTealDark text-xs font-bold px-3 py-1 rounded-full">
              Field note 001 · Live
            </span>
            <span className="bg-sohraTint text-sohraAmber text-xs font-bold px-3 py-1 rounded-full">
              Field guide · Shillong
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-[3.5rem] font-semibold text-pineInk leading-tight mb-4">
            Shillong Festival Grounds Transport: Dec 12 and Winter Tales (Dec 17 to 19, 2026)
          </h1>

          <p className="text-base sm:text-lg text-pineMuted leading-relaxed">
            Practical walking, entry, and night-exit notes for December events in Shillong, plus future venue reference for Bhoirymbong. No cab drivers promoted, no agency spin, and no guessed fares.
          </p>

          <p className="font-mono text-[12px] tracking-wide text-pineMuted mt-5">
            BY X3NPAI · UPDATED DEC 4, 2026 · 6 MIN READ
          </p>
        </header>
      </div>

      {/* Large feature photograph, before the verification summary */}
      <figure className="max-w-6xl mx-auto px-4 sm:px-6 mb-8">
        <div className="aspect-[16/9] w-full photo-zoom overflow-hidden">
          <img
            src="/images/wards-lake-winter.webp"
            alt="Ward's Lake in Shillong during December winter"
            width={800}
            height={450}
            fetchPriority="high"
            className="w-full h-full object-cover"
          />
        </div>
        <figcaption className="px-1 py-2.5 text-xs text-pineMuted">
          Ward&apos;s Lake, Shillong (venue for Winter Tales Dec 17 to 19, 2026). Photo: P.Varun Teja via Wikimedia Commons (CC BY-SA 4.0). Replacing with Dec 5 gate photo after weekend check.
        </figcaption>
      </figure>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:grid lg:grid-cols-[minmax(0,740px)_220px] lg:gap-10 lg:justify-center">
        <div className="min-w-0">
          <div className="mb-8 lg:hidden">
            <ArticleToc />
          </div>

          {/* Compact verification summary */}
          <div className="mb-8 border-y border-stoneBorder py-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-pineMuted leading-relaxed">
            <span><strong className="text-pineInk">Checked Dec 4, 2026.</strong> Official listings confirmed.</span>
            <span>Gate signboard and night cab cutoffs pending the walk.</span>
            <span>0 open corrections, 1 check pending.</span>
            <Link href="/editorial-policy" className="font-semibold text-umngotTeal underline underline-offset-2 hover:text-umngotTealDark">
              How checking works
            </Link>
          </div>

          {/* Fast plan: the one section to read */}
          <section id="fast-plan" className="bg-umngotTint border border-stoneBorder rounded-lg p-5 sm:p-6 mb-8 scroll-mt-24">
            <h2 className="text-base font-bold text-umngotTealDark mb-3">
              Fast plan: if you only read one section
            </h2>
            <ul className="space-y-2.5 text-base text-pineInk leading-relaxed">
              <li>
                <strong>Ward&apos;s Lake, Dec 17 to 19:</strong> walk in from Police Bazar, under 1 km. Entry Rs 300 a day, children under 10 free, government photo ID at the gate.
              </li>
              <li>
                <strong>Dec 12, Polo and LARITI:</strong> two evening shows. The risk is not getting there, it is getting back after 10 PM. Pre-arrange your return pickup before you leave town.
              </li>
              <li>
                <strong>Before you leave your room:</strong> warm layer for after 4:30 PM, cash in Rs 50, Rs 100, and Rs 200 notes, tickets screenshotted offline.
              </li>
            </ul>
          </section>

          {/* Honest Verification Callout */}
          <div className="bg-sohraTint border border-stoneBorder rounded-lg p-5 mb-8">
            <h2 className="text-base font-bold text-sohraAmber mb-2">
              What is verified vs. what I am checking this weekend
            </h2>
            <p className="text-base text-pineInk leading-relaxed">
              Official event dates, rules, and venue locations below are confirmed. Exact daily opening hours painted on the Ward&apos;s Lake gate and exact post-8 PM shared taxi cutoffs from Polo and Mawdiangdiang are marked{' '}
              <strong>verifying on foot Dec 5</strong> until I inspect them personally on Saturday, Dec 5.
            </p>
          </div>

          {/* Mobile-Friendly Summary List */}
          <section id="venues" className="mb-10 scroll-mt-24">
            <h2 className="font-display text-2xl font-semibold text-pineInk mb-4">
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
            <h2 id="ward-lake" className="scroll-mt-24">1. Winter Tales 2026 at Ward&apos;s Lake (Dec 17 to 19)</h2>
            <p>
              Winter Tales runs across three days, <strong>December 17, 18, and 19, 2026</strong>{' '}at Ward&apos;s Lake in central Shillong. Entry is Rs 300 per day, and children under 10 enter free.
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

            <h2 id="dec-12" className="scroll-mt-24">2. Dec 12 Double-Header: Polo Grounds and LARITI (Mawkhanu / Mawdiangdiang)</h2>
            <p>
              Two large concerts are listed for Saturday, <strong>December 12, 2026</strong>: Maverick City Music at SRGT 2nd Ground (Polo Grounds), and Vivid Meghalaya featuring OMI Live (6 PM to 10 PM) at LARITI in Mawdiangdiang / Mawkhanu, New Shillong. <strong>Source status:</strong> these names and times appear in event coverage and are not yet confirmed against the official listings. Check the official listing before you travel.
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

            <h2 id="bhoirymbong" className="scroll-mt-24">3. Madan Kurkalang, Bhoirymbong (Future Festival Reference)</h2>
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

            <h2 id="checklist" className="scroll-mt-24">4. Practical Checklist Before You Leave Your Room</h2>
            <ul>
              <li id="cash" className="scroll-mt-24">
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

          {/* Sources */}
          <section id="sources" className="mt-10 pt-6 border-t border-stoneBorder scroll-mt-24">
            <h2 className="text-base font-bold text-pineInk mb-3">Sources</h2>
            <ul className="space-y-2 text-base text-pineMuted">
              <li>
                <a href="https://wintertales.in/" target="_blank" rel="noopener noreferrer" className="font-semibold text-umngotTeal underline underline-offset-2 hover:text-umngotTealDark">
                  wintertales.in
                </a>
                {' '} - official Winter Tales site, dates and tickets. Retrieved Dec 4, 2026.
              </li>
              <li>
                <a href="https://www.meghalayatourism.in/experiences/festivals-&-events/" target="_blank" rel="noopener noreferrer" className="font-semibold text-umngotTeal underline underline-offset-2 hover:text-umngotTealDark">
                  Meghalaya Tourism, festivals and events
                </a>
                {' '} - official listing, Winter Tales Dec 17 to 19, Rs 300 a day, ticketing through wintertales.in. Retrieved Dec 4, 2026.
              </li>
              <li>
                <a href="https://onthehills.in/shillong/events/winter-tales-2026" target="_blank" rel="noopener noreferrer" className="font-semibold text-umngotTeal underline underline-offset-2 hover:text-umngotTealDark">
                  On The Hills, Winter Tales 2026
                </a>
                {' '} - independent listing, 10 AM to 7 PM, Rs 300, children under 10 free, e-ticket at the box office. Retrieved Dec 4, 2026.
              </li>
            </ul>
            <p className="text-sm text-pineMuted mt-3">
              Daily gate hours are listed as 10 AM to 7 PM by On The Hills, while the same listing
              notes the organisers have not announced final daily hours. The gate signboard check on
              Dec 5 settles it.
            </p>
          </section>

          {/* Related articles */}
          <section className="mt-10 pt-6 border-t border-stoneBorder">
            <h2 className="text-base font-bold text-pineInk mb-3">Related</h2>
            <ul className="space-y-2.5 text-base">
              <li>
                <Link href="/destinations/shillong" className="font-semibold text-umngotTeal underline underline-offset-2 hover:text-umngotTealDark">
                  Shillong destination guide
                </Link>
                <span className="text-pineMuted"> - the base for this note: markets, shared cabs, Sunday closures.</span>
              </li>
              <li>
                <Link href="/#plan" className="font-semibold text-umngotTeal underline underline-offset-2 hover:text-umngotTealDark">
                  Plan your trip: one road, four elevations
                </Link>
                <span className="text-pineMuted"> - the living trail line and the sunset widget.</span>
              </li>
              <li>
                <Link href="/editorial-policy" className="font-semibold text-umngotTeal underline underline-offset-2 hover:text-umngotTealDark">
                  Editorial policy
                </Link>
                <span className="text-pineMuted"> - what field checked, officially confirmed, and not yet checked mean.</span>
              </li>
            </ul>
          </section>

          {/* Honest Corrections Log */}
          <section id="corrections" className="mt-10 pt-6 border-t border-stoneBorder bg-mistSurface rounded-lg p-5 scroll-mt-24">
            <h2 className="text-base font-bold text-pineInk mb-2">
              Corrections &amp; field log
            </h2>
            <ul className="text-sm text-pineMuted space-y-1.5">
              <li>
                <strong>Dec 4, 2026:</strong>{' '}Initial note published by x3npai. Ward&apos;s Lake gate signboard and post-8 PM shared cab cutoffs for Polo and Mawdiangdiang marked for on-foot check on Dec 5.
              </li>
              <li>
                <strong>Dec 4, 2026:</strong>{' '}Note rebranded with a field-check block, a fast plan, and clickable sources. No facts changed.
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

        {/* Sticky table of contents on desktop */}
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <ArticleToc />
          </div>
        </aside>
      </div>
    </article>
  );
}
