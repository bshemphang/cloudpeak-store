import Link from 'next/link';

export default function FieldLog() {
  return (
    <section id="field-log" className="py-20 sm:py-32 bg-cloudPaper scroll-mt-20">
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8">
        <p className="eyebrow text-umngotTeal mb-3">Shillong Field Log</p>
        <h2 data-reveal="rise" className="font-display font-semibold leading-[1.02] text-pineInk text-[clamp(2.6rem,6vw,5.5rem)] max-w-4xl">
          What has changed <span className="italic font-medium">on the ground?</span>
        </h2>
        <p className="text-base sm:text-lg text-pineMuted leading-relaxed mt-4 max-w-measure">
          Real checks only. A pending check is shown as pending, and nothing is published
          until it is checked.
        </p>

        {/* First live entry, with evidence photo */}
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 mt-12 items-start">
          <figure className="lg:col-span-7">
            <div data-reveal="mask" className="overflow-hidden">
              <img
                src="/images/shillong-city-2.webp"
                alt="Shillong city at sunset, houses spread across the hills"
                width={1200}
                height={554}
                loading="lazy"
                className="w-full aspect-[16/9] object-cover"
              />
            </div>
            <figcaption className="font-mono text-[10px] tracking-wide text-pineMuted/70 mt-3 leading-relaxed">
              LOC: SHILLONG AT SUNSET · PHOTO: NARAYANRAI011, WIKIMEDIA COMMONS (CC BY-SA 4.0)
            </figcaption>
          </figure>
          <div className="lg:col-span-5">
            <p className="font-mono text-[12px] font-semibold tracking-wide text-pineMuted">
              DEC 4, 2026
            </p>
            <p className="mt-2">
              <span className="text-xs font-bold px-2.5 py-1 rounded bg-umngotTint text-umngotTealDark">
                Live · Checked Dec 4
              </span>
            </p>
            <h3 className="font-display text-3xl font-semibold text-pineInk mt-4">
              December Events note published
            </h3>
            <p className="font-mono text-[11px] tracking-wide text-pineMuted mt-2">
              SHILLONG · WARD&apos;S LAKE, POLO GROUNDS, LARITI
            </p>
            <p className="text-base text-pineMuted leading-relaxed mt-3">
              The first live note, covering Winter Tales Dec 17 to 19 and the Dec 12 double
              header, with night-return warnings and a public corrections log.
            </p>
            <p className="text-sm text-pineMuted leading-relaxed mt-3">
              Check performed: official listings for Winter Tales and Meghalaya Tourism read
              Dec 4, 2026. Gate signboard and night cab cutoffs still pending a walk.
            </p>
            <Link
              href="/shillong-december-events-notes"
              className="text-sm font-bold text-umngotTeal hover:text-umngotTealDark inline-flex items-center gap-1.5 mt-4"
            >
              Read the note
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
                <path d="M1 5h11M9 1l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </article>

        {/* Pending entry: no photo until the walk happens */}
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 mt-14 pt-10 border-t border-stoneBorder items-start">
          <div className="lg:col-span-7">
            <p className="font-mono text-[12px] font-semibold tracking-wide text-pineMuted">
              DEC 5, 2026
            </p>
            <p className="mt-2">
              <span className="text-xs font-bold px-2.5 py-1 rounded bg-sohraTint text-sohraAmber">
                Pending
              </span>
            </p>
            <h3 className="font-display text-3xl font-semibold text-pineInk mt-4">
              Ward&apos;s Lake gate signboard walk
            </h3>
            <p className="font-mono text-[11px] tracking-wide text-pineMuted mt-2">
              WARD&apos;S LAKE GATE, SHILLONG
            </p>
            <p className="text-base text-pineMuted leading-relaxed mt-3 max-w-measure">
              Read the painted gate hours and ask Police Bazar shared-cab stands when shared
              rides stop toward Polo and Mawdiangdiang.
            </p>
            <p className="text-sm text-pineMuted leading-relaxed mt-3 max-w-measure">
              No photo yet. The gate photo comes after the walk, not before.
            </p>
          </div>
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-pineMuted/70 border border-dashed border-stoneBorder rounded-lg px-5 py-8 text-center leading-relaxed">
              Evidence photo pending the walk
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
