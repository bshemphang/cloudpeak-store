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
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-pineInk leading-tight mb-4">
          Our Story
        </h1>
        <p className="text-sm font-semibold text-pineMuted">
          By x3npai, Shillong resident
        </p>
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14">
        <div className="bg-mistSurface p-6 sm:p-10 text-left border border-stoneBorder rounded-lg">

          <p className="font-display text-2xl sm:text-3xl font-bold text-pineInk leading-snug mb-8">
            Cloudpeak started as an unfinished apparel test. Now it hosts straight Shillong local notes.
          </p>

          <div className="space-y-6 text-base text-pineMuted leading-relaxed">
            <p>
              I live in Shillong. I watched visitors get the wrong advice again and again: closed on Sunday, no cash at the gate, a sunset that ends the day at 4:30 PM, and a night cab that never came. The agencies selling those trips do not live here. I do.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-8 border-y border-stoneBorder my-8">
              <div>
                <h3 className="font-bold text-umngotTealDark uppercase tracking-widest text-xs mb-3">Zero commission</h3>
                <p>I do not own cabs, represent drivers, take hotel commissions, or run a shop network. There are no affiliate links or paid products on this site right now.</p>
              </div>
              <div>
                <h3 className="font-bold text-umngotTealDark uppercase tracking-widest text-xs mb-3">Verified, or marked</h3>
                <p>Every guide carries a Last checked date. What I have not checked on foot is labelled unverified, not guessed, and fixed in the corrections log when I do check it.</p>
              </div>
            </div>

            <p>
              I stay anonymous as x3npai, so my personal name, face, and personal email stay off the internet. Contact is cloudpeakindia@gmail.com. If a timing or fare on this site is wrong, tell me and I will update it.
            </p>
          </div>

          <div className="mt-10">
            <Link
              href="/shillong-december-events-notes"
              className="inline-block bg-umngotTeal text-white font-semibold text-base px-6 py-3.5 rounded-md hover:bg-umngotTealDark transition-colors"
            >
              Read the December Events Note
            </Link>
          </div>

        </div>
      </section>

    </div>
  );
}
