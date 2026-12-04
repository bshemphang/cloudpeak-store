import Link from 'next/link';
import MountainRidgeDivider from '../../components/MountainRidgeDivider';
import ScrollReveal from '../../components/ScrollReveal';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Story | Cloudpeak Shillong',
  description: 'Cloudpeak started as an unfinished apparel test. Now it hosts straight, street-checked Shillong local notes by x3npai, a local in Shillong.',
  keywords: ['Cloudpeak story', 'Shillong local notes', 'x3npai'],
};

export default function About() {
  return (
    <div className="bg-storeWhite min-h-screen pb-24">

      <section className="bg-midnightNavy py-16 md:py-24 text-center px-4">
        <h1 className="font-display text-5xl md:text-8xl text-summitGold uppercase tracking-wide leading-none mb-6">
          Our Story.
        </h1>
        <p className="text-summitGold/60 font-bold tracking-[0.3em] uppercase text-xs">
          By x3npai, Shillong resident
        </p>
      </section>

      <MountainRidgeDivider />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-16">
        <ScrollReveal>
          <div className="bg-cardGray p-6 md:p-16 text-left border border-borderGray">

            <p className="font-display text-2xl md:text-5xl text-midnightNavy uppercase tracking-wide leading-snug mb-8">
              Cloudpeak started as an unfinished apparel test. Now it hosts straight Shillong local notes.
            </p>

            <div className="space-y-6 text-sm text-midnightNavy/70 font-medium leading-relaxed">
              <p>
                I live in Shillong. I watched visitors get the wrong advice again and again: closed on Sunday, no cash at the gate, a sunset that ends the day at 4:30 PM, and a night cab that never came. The agencies selling those trips do not live here. I do.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8 border-y border-borderGray my-8">
                <div>
                  <h3 className="font-bold text-summitGoldDark uppercase tracking-widest text-xs mb-3">Zero commission</h3>
                  <p>I do not own cabs, represent drivers, take hotel commissions, or run a shop network. There are no affiliate links or paid products on this site right now.</p>
                </div>
                <div>
                  <h3 className="font-bold text-summitGoldDark uppercase tracking-widest text-xs mb-3">Verified, or marked</h3>
                  <p>Every guide carries a Last checked date. What I have not checked on foot is labelled unverified, not guessed, and fixed in the corrections log when I do check it.</p>
                </div>
              </div>

              <p>
                I stay anonymous as x3npai, so my personal name, face, and personal email stay off the internet. Contact is cloudpeakindia@gmail.com. If a timing or fare on this site is wrong, tell me and I will update it.
              </p>
            </div>

            <div className="mt-12">
              <Link
                href="/shillong-december-events-notes"
                className="inline-block border-2 border-midnightNavy text-midnightNavy font-bold uppercase tracking-widest text-xs px-10 py-4 hover:bg-midnightNavy hover:text-summitGold transition-colors"
              >
                Read the December Events Note
              </Link>
            </div>

          </div>
        </ScrollReveal>
      </section>

    </div>
  );
}
