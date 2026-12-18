import Link from 'next/link';

const faqs = [
  {
    q: 'How do you check a place?',
    a: 'I walk it, photograph the gate or signboard, and note the date. Dates, prices, and gate times come from official listings first, then from the walk. Anything I have not checked on foot is labelled unverified, and fixed in the corrections log when I do check it.',
  },
  {
    q: 'Do you book cabs, recommend drivers, or sell tours?',
    a: 'No. I do not own cabs, represent drivers, take hotel commissions, or run a shop network. Not having a cab fleet to protect is the only reason I can write honestly about touts and shared local taxis.',
  },
  {
    q: 'How can I trust anonymous notes from x3npai?',
    a: 'Do not trust a handle blindly. Check the Last checked date on each guide, the source links under it, and the real Shillong gate and street photos as they are added. Private identity, public evidence: that is the deal on this site.',
  },
];

export default function FaqSection() {
  return (
    <section className="relative py-20 sm:py-32 bg-mistSurface overflow-hidden">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0B211B] to-transparent pointer-events-none" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <p className="eyebrow text-umngotTeal mb-3">Questions</p>
        <h2 data-reveal="rise" className="font-display font-semibold leading-[1.02] text-pineInk text-[clamp(2.4rem,5vw,4.5rem)] mb-12">
          Quick <span className="italic font-medium">questions.</span>
        </h2>

        <div className="">
          {faqs.map((item) => (
            <div
              key={item.q}
              className="border-t border-stoneBorder py-7"
            >
              <h3 className="font-display text-2xl font-semibold text-pineInk mb-2">{item.q}</h3>
              <p className="text-base text-pineMuted leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>

        <p className="text-base text-pineMuted mt-8">
          Questions or corrections:{' '}
          <a
            href="mailto:cloudpeakindia@gmail.com"
            className="font-semibold text-umngotTeal underline underline-offset-2 hover:text-umngotTealDark"
          >
            cloudpeakindia@gmail.com
          </a>
          {' '}·{' '}
          <Link href="/about" className="font-semibold text-umngotTeal underline underline-offset-2 hover:text-umngotTealDark">
            Why this site is called Cloudpeak
          </Link>
        </p>
      </div>
    </section>
  );
}
