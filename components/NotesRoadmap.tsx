import Link from 'next/link';

const coming = [
  {
    title: 'Winter Sohra, Dawki and Nongriat Timing Math',
    date: 'Coming Dec 7',
    desc: 'Why a 4:30 PM winter sunset breaks Google Maps itineraries, plus Dawki boat and commission cautions.',
  },
  {
    title: 'Shillong Sunday Open Audit',
    date: 'Coming Dec 8',
    desc: 'Places actually open on Sunday in Laitumkhrah and Police Bazar, plus verified attraction closed days.',
  },
  {
    title: 'Police Bazar Scams and Shared-Cab Corners',
    date: 'Coming Dec 8',
    desc: 'Touts, commission traps, the 2-wheeler ban alternatives, and real shared yellow-black taxi norms.',
  },
  {
    title: 'Cash and Zero-Network Realities',
    date: 'Coming Dec 9',
    desc: 'Working ATMs, small-note rules, and where signal drops in the Nongriat valley, Mawryngkhang, and Dawki.',
  },
  {
    title: 'Cab-Share Board',
    date: 'Coming next',
    desc: 'Free traveller-to-traveller cab-split board, moderated by x3npai. Social handles only, no phone numbers, no driver spam.',
  },
];

export default function NotesRoadmap() {
  return (
    <section id="the-notes" className="py-16 sm:py-24 bg-mistSurface border-y border-stoneBorder">
      <div className="max-w-wide mx-auto px-4 sm:px-6">
        <p className="eyebrow text-umngotTeal mb-3">All notes</p>
        <h2 className="h-section text-pineInk">What is live, what is next.</h2>
        <p className="text-base sm:text-lg text-pineMuted leading-relaxed mt-4 max-w-measure">
          Every live note carries a last-checked date. Unpublished notes are marked coming soon,
          not verified. Nothing here is a promise about a place I have not walked yet.
        </p>

        <div className="mt-10">
          <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-umngotTealDark mb-4">
            Live now · 1 note
          </p>
          <Link
            href="/shillong-december-events-notes"
            className="block bg-cloudPaper border border-umngotTeal rounded-lg p-6 hover:shadow-lg transition-shadow duration-500 ease-expoOut"
          >
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <span className="text-xs font-bold px-2.5 py-1 rounded bg-umngotTint text-umngotTealDark">
                Live
              </span>
              <span className="text-xs font-semibold text-sohraAmber">Checked Dec 4, 2026</span>
            </div>
            <h3 className="font-display text-2xl font-semibold text-pineInk">December Events Notes</h3>
            <p className="text-base text-pineMuted leading-relaxed mt-2 max-w-measure">
              Dec 12 Polo and LARITI, and Dec 17 to 19 Winter Tales at Ward&apos;s Lake. Walk,
              exit, and night return reality.
            </p>
          </Link>
        </div>

        <div className="mt-10">
          <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-pineMuted mb-4">
            Coming next · Not yet verified
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {coming.map((guide) => (
              <div
                key={guide.title}
                className="bg-cloudPaper border border-stoneBorder rounded-lg p-5"
              >
                <span className="text-xs font-bold px-2.5 py-1 rounded bg-mistSurface border border-stoneBorder text-pineMuted">
                  {guide.date}
                </span>
                <h3 className="text-lg font-bold text-pineInk leading-snug mt-3">
                  {guide.title}
                </h3>
                <p className="text-base text-pineMuted leading-relaxed mt-2">{guide.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
