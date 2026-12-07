import Link from 'next/link';

const decisions = [
  {
    venue: "Ward's Lake",
    when: 'Dec 17 to 19',
    line: 'Winter Tales, Rs 300 a day. Walk in from Police Bazar, under 1 km. Carry a government photo ID.',
  },
  {
    venue: 'Polo Grounds',
    when: 'Dec 12',
    line: 'A large concert is reported at Polo Grounds, not yet verified. Evening diversions around Polo and Lumjingshai are likely. Pre-arrange your return.',
  },
  {
    venue: 'LARITI',
    when: 'Dec 12, 6 to 10 PM',
    line: 'A second show is reported at LARITI, about 7 to 9 km out, not yet verified. The 10 PM exit is the risk. Pre-arrange pickup before you leave town.',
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
              Dec 12 at Polo and LARITI, and Dec 17 to 19 Winter Tales at Ward&apos;s Lake.
              Walk, exit, and night return reality, with the gate rules people miss and the
              10 PM exit trap at New Shillong.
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
