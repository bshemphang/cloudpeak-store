import Link from 'next/link';

type Entry = {
  date: string;
  title: string;
  location: string;
  status: string;
  statusKind: 'live' | 'done' | 'pending';
  summary: string;
  href?: string;
  linkLabel?: string;
};

const ENTRIES: Entry[] = [
  {
    date: 'Dec 4, 2026',
    title: 'December Events note published',
    location: 'Shillong · Ward’s Lake, Polo Grounds, LARITI',
    status: 'Live · Checked Dec 4',
    statusKind: 'live',
    summary:
      'The first live note, covering Winter Tales Dec 17 to 19 and the Dec 12 double header, with night-return warnings and a public corrections log.',
    href: '/shillong-december-events-notes',
    linkLabel: 'Read the note',
  },
  {
    date: 'Dec 4, 2026',
    title: '3D hills section removed',
    location: 'cloudpeak.in homepage',
    status: 'Done',
    statusKind: 'done',
    summary:
      'The Three.js low-poly hills model failed to load in the browser after three loading strategies, so it was cut and replaced with a static Dawki photo.',
    href: '/#land',
    linkLabel: 'See the photo section',
  },
  {
    date: 'Dec 5, 2026',
    title: 'Engineering pass on the hub',
    location: 'cloudpeak.in codebase',
    status: 'Done',
    statusKind: 'done',
    summary:
      'Dead styles and colour tokens cut, homepage split into sections, mobile menu closes with Escape, one sound toggle, font weights trimmed.',
  },
  {
    date: 'Dec 5, 2026',
    title: 'Ward’s Lake gate signboard walk',
    location: 'Ward’s Lake gate, Shillong',
    status: 'Pending',
    statusKind: 'pending',
    summary:
      'Read the painted gate hours and ask Police Bazar shared-cab stands when shared rides stop toward Polo and Mawdiangdiang.',
  },
];

const statusStyles: Record<Entry['statusKind'], string> = {
  live: 'bg-umngotTint text-umngotTealDark',
  done: 'bg-mistSurface border border-stoneBorder text-pineMuted',
  pending: 'bg-sohraTint text-sohraAmber',
};

export default function FieldLog() {
  return (
    <section id="field-log" className="py-16 sm:py-24 bg-cloudPaper scroll-mt-20">
      <div className="max-w-wide mx-auto px-4 sm:px-6">
        <p className="eyebrow text-umngotTeal mb-3">Shillong Field Log</p>
        <h2 className="h-section text-pineInk max-w-3xl">
          What has changed on the ground?
        </h2>
        <p className="text-base sm:text-lg text-pineMuted leading-relaxed mt-4 max-w-measure">
          Real updates only. A pending check is shown as pending, and nothing is published
          until it is checked.
        </p>

        <div className="mt-10 border-t border-stoneBorder">
          {ENTRIES.map((entry) => (
            <article key={entry.title} className="py-7 border-b border-stoneBorder grid grid-cols-1 md:grid-cols-[160px_1fr] gap-3 md:gap-8">
              <div>
                <p className="font-mono text-[12px] font-semibold tracking-wide text-pineMuted">
                  {entry.date.toUpperCase()}
                </p>
                <p className="mt-2">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded ${statusStyles[entry.statusKind]}`}>
                    {entry.status}
                  </span>
                </p>
              </div>
              <div>
                <h3 className="font-display text-2xl font-semibold text-pineInk">{entry.title}</h3>
                <p className="font-mono text-[11px] tracking-wide text-pineMuted mt-1">
                  {entry.location.toUpperCase()}
                </p>
                <p className="text-base text-pineMuted leading-relaxed mt-2 max-w-measure">{entry.summary}</p>
                {entry.href && (
                  <Link
                    href={entry.href}
                    className="text-sm font-bold text-umngotTeal hover:text-umngotTealDark inline-flex items-center gap-1.5 mt-3"
                  >
                    {entry.linkLabel}
                    <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
                      <path d="M1 5h11M9 1l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
