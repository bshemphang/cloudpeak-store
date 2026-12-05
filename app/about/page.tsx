import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Story | Cloudpeak Shillong',
  description: 'Cloudpeak started as an unfinished apparel test. Now it hosts straight, street-checked Shillong local notes by x3npai, a local in Shillong.',
  keywords: ['Cloudpeak story', 'Shillong local notes', 'x3npai'],
};

export default function About() {
  return (
    <div className="bg-cloudPaper text-pineInk min-h-screen pb-24">

      <section className="py-12 sm:py-16 text-center px-4 border-b border-stoneBorder">
        <p className="eyebrow text-umngotTeal mb-3">About</p>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-pineInk leading-tight mb-4">
          Our Story
        </h1>
        <p className="text-sm font-semibold text-pineMuted">
          By x3npai, Shillong resident · 25.5788° N, 91.8933° E
        </p>
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14">
        <div className="bg-mistSurface p-6 sm:p-10 text-left border border-stoneBorder rounded-lg">

          <p className="font-display text-2xl sm:text-3xl font-semibold text-pineInk leading-snug mb-8">
            Cloudpeak started as an unfinished apparel test. Now it hosts straight Shillong local notes.
          </p>

          <div className="space-y-6 text-base text-pineMuted leading-relaxed">
            <p>
              I live in Shillong. I watched visitors get the wrong advice again and again: closed on Sunday, no cash at the gate, a sunset that ends the day at 4:30 PM, and a night cab that never came. The agencies selling those trips do not live here. I do.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-8 border-y border-stoneBorder my-8">
              <div>
                <h3 className="font-bold text-umngotTealDark uppercase tracking-widest text-xs mb-3">Independent recommendations</h3>
                <p>I do not own cabs, represent drivers, take hotel commissions, or run a shop network. There are no affiliate links or paid products on this site right now. When they arrive, they will be labelled as paid.</p>
              </div>
              <div>
                <h3 className="font-bold text-umngotTealDark uppercase tracking-widest text-xs mb-3">Verified, or marked</h3>
                <p>Every guide carries a Last checked date. What I have not checked on foot is labelled unverified, not guessed, and fixed in the corrections log when I do check it.</p>
              </div>
            </div>

            <h2 className="font-display text-2xl font-semibold text-pineInk pt-2">
              How I check a place
            </h2>
            <ol className="list-decimal pl-5 space-y-2">
              <li>Official listings first: dates, prices, and rules from the organiser or the state tourism site.</li>
              <li>A walk with a phone camera: the gate signboard, the cab corner, the road out.</li>
              <li>Two local voices where it matters: a shared-cab driver, a stall owner, a guard.</li>
              <li>Every fact gets a label: verified, observed, or unverified. Nothing is guessed.</li>
              <li>Corrections go in the public log on the note, with the date.</li>
            </ol>

            <h2 className="font-display text-2xl font-semibold text-pineInk pt-2">
              Corrections policy
            </h2>
            <p>
              If a timing or fare on this site is wrong, email cloudpeakindia@gmail.com and it gets
              fixed and logged with the date. I would rather correct a note in public than leave a
              wrong price up for a stranger to trust.
            </p>

            <h2 className="font-display text-2xl font-semibold text-pineInk pt-2">
              Changelog
            </h2>
            <ul className="space-y-2">
              <li>
                <strong className="text-pineInk">Dec 5, 2026:</strong> engineering pass: dead styles and colour tokens removed, homepage split into sections, mobile menu closes with Escape, one sound toggle, Newsreader trimmed to the weights actually used.
              </li>
              <li>
                <strong className="text-pineInk">Dec 4, 2026:</strong> site rebranded as a cinematic field journal: Newsreader display type, mono field metadata, a living trail line, and a sunset and cost widget. The broken 3D hills section was cut and replaced with a static photo.
              </li>
              <li>
                <strong className="text-pineInk">Dec 4, 2026:</strong> December Events note published: Winter Tales Dec 17 to 19, Dec 12 Polo and LARITI.
              </li>
            </ul>

            <p>
              I stay anonymous as x3npai, so my personal name, face, and personal email stay off the internet. Contact is cloudpeakindia@gmail.com. Private identity, public evidence: that is the deal on this site.
            </p>
          </div>

          <div className="mt-10">
            <Link
              href="/shillong-december-events-notes"
              className="inline-block bg-umngotTeal text-white font-semibold text-base px-6 py-3.5 rounded-full hover:bg-umngotTealDark transition-colors"
            >
              Read the December Events Note
            </Link>
          </div>

        </div>
      </section>

    </div>
  );
}
