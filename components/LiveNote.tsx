import Link from 'next/link';

const decisions = [
  {
    venue: "Ward's Lake",
    when: 'On now, till Dec 19',
    line: 'Winter Tales is on now, Rs 300 a day. Walk in from Police Bazar, under 1 km. Carry a government photo ID.',
  },
  {
    venue: 'Polo Grounds',
    when: 'Dec 12, passed',
    line: 'The reported Polo Grounds concert date has passed. It was never verified here, so no result is claimed.',
  },
  {
    venue: 'LARITI',
    when: 'Dec 12, passed',
    line: 'The reported LARITI show date has passed. It was never verified here, so no result is claimed.',
  },
];

export default function LiveNote() {
  return (
    <section id="live-note" className="py-20 sm:py-32 bg-cloudPaper">
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8">
        <p className="eyebrow text-umngotTeal mb-3">Beyond the postcard · Field note 001 · Live</p>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-3">
            <h2 data-reveal="rise" className="font-display font-semibold leading-[1.02] text-pineInk text-[clamp(2.4rem,5vw,4.5rem)]">
              December Events Notes
            </h2>
            <p className="text-base sm:text-lg text-pineMuted leading-relaxed mt-4 max-w-measure">
              Winter Tales is on at Ward&apos;s Lake till Dec 19. Walk, exit, and night return
              reality, with the gate rules people miss. The Dec 12 reported shows have passed.
            </p>
            <div className="mt-6 space-y-3">
              {decisions.map((d) => (
                <div key={d.venue} className="flex gap-5 border-t border-stoneBorder py-5">
                  <div className="shrink-0 w-28">
                    <p className="font-bold text-pineInk leading-snug">{d.venue}</p>
                    <p className="font-mono text-[11px] font-semibold tracking-wide text-sohraAmber mt-0.5">
                      {d.when}
                    </p>
                  </div>
                  <p className="text-base text-pineMuted leading-relaxed">{d.line}</p>
                </div>
              ))}
            </div>
            <Link
              href="/shillong-december-events-notes"
              className="inline-flex items-center justify-center bg-umngotTeal text-white text-base font-semibold px-7 py-4 rounded-full hover:bg-umngotTealDark transition-colors mt-7"
            >
              Read the full note
            </Link>
          </div>
          <figure className="lg:col-span-2 reveal">
            <div data-reveal="mask" className="overflow-hidden">
              <img
                src="/images/wards-lake-winter.webp"
                alt="Ward's Lake in Shillong during winter"
                width={800}
                height={450}
                loading="lazy"
                className="w-full aspect-[16/10] object-cover"
              />
            </div>
            <figcaption className="font-mono text-[11px] tracking-wide text-pineMuted mt-3 leading-relaxed">
              LOC: WARD&apos;S LAKE, SHILLONG · PHOTO: P.VARUN TEJA, WIKIMEDIA COMMONS (CC BY-SA 4.0) · GATE PHOTO PENDING THE WALK
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
